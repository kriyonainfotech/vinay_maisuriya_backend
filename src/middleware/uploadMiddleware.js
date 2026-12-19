const fs = require('fs');
const { randomUUID } = require('crypto');
const path = require('path');
const multer = require('multer');

const UPLOAD_DIR = path.join(__dirname, '..', '..', 'uploads');
const VERCEL_FILE_LIMIT = 4 * 1024 * 1024;

function mediaFilename(file) {
  const ext = path.extname(file.originalname || '.png').toLowerCase().replace(/[^a-z0-9.]/g, '');
  const safeBase = path
    .basename(file.originalname || 'asset', path.extname(file.originalname || ''))
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .slice(0, 40);
  return `${randomUUID()}-${safeBase}${ext}`;
}

const storage = process.env.VERCEL ? multer.memoryStorage() : multer.diskStorage({
  destination(_req, _file, cb) {
    fs.mkdir(UPLOAD_DIR, { recursive: true }, (error) => cb(error, UPLOAD_DIR));
  },
  filename(_req, file, cb) {
    cb(null, mediaFilename(file));
  },
});

const fileFilter = (_req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    const err = new Error('Only image files (PNG, JPG, WEBP, SVG) are allowed.');
    err.statusCode = 400;
    cb(err);
  }
};

const uploadImage = multer({
  storage,
  fileFilter,
  limits: { fileSize: process.env.VERCEL ? VERCEL_FILE_LIMIT : 5 * 1024 * 1024 },
});

const videoFilter = (_req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith('video/')) {
    cb(null, true);
  } else {
    const err = new Error('Only video files (MP4, WEBM, MOV) are allowed.');
    err.statusCode = 400;
    cb(err);
  }
};

const uploadVideo = multer({
  storage,
  fileFilter: videoFilter,
  limits: { fileSize: process.env.VERCEL ? VERCEL_FILE_LIMIT : 100 * 1024 * 1024 },
});

module.exports = { uploadImage, uploadVideo, UPLOAD_DIR, mediaFilename };
