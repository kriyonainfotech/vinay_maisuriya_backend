const { SiteContent } = require('../models/SiteContent');
const { connection } = require('mongoose');
const { mediaFilename } = require('../middleware/uploadMiddleware');
const { DEFAULT_SITE_CONTENT, hydrateProfileDetails } = require('../utils/defaultSiteContent');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { assertGroupSchedulesRetained } = require('../utils/courseSessions');

/**
 * Ensure the singleton SiteContent document exists in MongoDB.
 */
async function ensureSiteContent() {
  const existing = await SiteContent.findOne({ slug: 'main' });
  if (!existing) {
    const now = new Date();
    const result = await SiteContent.updateOne(
      { slug: 'main' },
      { $setOnInsert: { ...DEFAULT_SITE_CONTENT, createdAt: now, updatedAt: now } },
      { upsert: true, timestamps: false }
    );
    if (result.upsertedCount > 0) {
      console.log('Default dynamic site content seeded.');
    }
    return;
  }

  const legacyCourse = existing.programs.find((program) =>
    program.id === 'course-reverse-diabetes' &&
    !program.useCustomDetails &&
    /^Reverse Type 2 Diabetes Naturally(?:\s*[\u2013\u2014-]\s*Cut Off All Medications)?$/i.test(program.title?.trim())
  );
  if (!legacyCourse) return;

  const course = DEFAULT_SITE_CONTENT.programs.find((program) => program.id === legacyCourse.id);
  const fields = ['title', 'summary', 'description', 'overview', 'includedTitle', 'highlights', 'topics', 'processSteps', 'preparation', 'faqs'];
  const updates = Object.fromEntries(fields.map((field) => ['programs.$.' + field, course[field]]));
  if (!legacyCourse.slug || legacyCourse.slug === 'reverse-type-2-diabetes-naturally') {
    updates['programs.$.slug'] = course.slug;
  }

  await SiteContent.updateOne(
    { _id: existing._id, programs: { $elemMatch: {
      id: legacyCourse.id, title: legacyCourse.title, useCustomDetails: { $ne: true },
      slug: legacyCourse.slug ?? null,
    } } },
    { $set: updates },
  );
}

/**
 * GET /api/site-content
 * Public endpoint returning all dynamic website sections and configuration.
 */
const getSiteContent = asyncHandler(async (_req, res) => {
  let content = await SiteContent.findOne({ slug: 'main' });
  if (!content) {
    content = await SiteContent.create(DEFAULT_SITE_CONTENT);
  }
  return sendSuccess(res, 200, 'Site content loaded', hydrateProfileDetails(content.toObject({ flattenMaps: true })));
});

/**
 * PUT /api/site-content
 * SuperAdmin endpoint updating any part (or all) of the dynamic website content.
 */
const updateSiteContent = asyncHandler(async (req, res) => {
  const updates = { ...req.body };
  delete updates._id;
  delete updates.slug;
  delete updates.createdAt;
  delete updates.updatedAt;
  delete updates.__v;
  if (Array.isArray(updates.programs)) await assertGroupSchedulesRetained(updates.programs);

  const updated = await SiteContent.findOneAndUpdate(
    { slug: 'main' },
    { $set: updates },
    { new: true, upsert: true, runValidators: true }
  );

  return sendSuccess(res, 200, 'Website content saved and published live',
    hydrateProfileDetails(updated.toObject({ flattenMaps: true })));
});

/**
 * POST /api/site-content/reset
 * SuperAdmin endpoint restoring default template content.
 */
const resetSiteContent = asyncHandler(async (_req, res) => {
  await assertGroupSchedulesRetained(DEFAULT_SITE_CONTENT.programs);
  const reset = await SiteContent.findOneAndUpdate(
    { slug: 'main' },
    { $set: DEFAULT_SITE_CONTENT },
    { new: true, upsert: true }
  );
  return sendSuccess(res, 200, 'Site content reset to defaults',
    hydrateProfileDetails(reset.toObject({ flattenMaps: true })));
});

/**
 * POST /api/site-content/upload
 * SuperAdmin endpoint to upload an image and receive its public /uploads URL.
 */
const uploadSiteMedia = asyncHandler(async (req, res) => {
  if (!req.file) {
    const error = new Error('Please choose an image file to upload.');
    error.statusCode = 400;
    throw error;
  }

  const filename = req.file.filename || mediaFilename(req.file);
  if (req.file.buffer) {
    await connection.db.collection('site_media').insertOne({
      _id: filename,
      type: req.file.mimetype,
      data: req.file.buffer,
    });
  }

  return sendSuccess(res, 201, 'Media uploaded successfully', {
    url: `/uploads/${filename}`,
    filename,
  });
});

const getUploadedMedia = asyncHandler(async (req, res, next) => {
  const file = await connection.db.collection('site_media').findOne(
    { _id: req.params.filename },
    { promoteBuffers: true }
  );
  if (!file) return next();

  res.set({
    'Content-Type': file.type,
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': 'sandbox',
    'Cache-Control': 'public, max-age=31536000, immutable',
    'Accept-Ranges': 'bytes',
  });

  const range = req.range(file.data.length);
  if (range === -1) {
    res.set('Content-Range', `bytes */${file.data.length}`);
    return res.status(416).end();
  }
  if (range?.type === 'bytes' && range.length === 1) {
    const { start, end } = range[0];
    res.set('Content-Range', `bytes ${start}-${end}/${file.data.length}`);
    return res.status(206).send(file.data.subarray(start, end + 1));
  }

  return res.send(file.data);
});

module.exports = {
  ensureSiteContent,
  getSiteContent,
  updateSiteContent,
  resetSiteContent,
  uploadSiteMedia,
  getUploadedMedia,
};
