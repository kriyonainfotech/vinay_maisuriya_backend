const express = require('express');
const {
  getSiteContent,
  updateSiteContent,
  resetSiteContent,
  uploadSiteMedia,
} = require('../controllers/siteContentController');
const { requireAdminAuth } = require('../middleware/authMiddleware');
const { uploadImage, uploadVideo } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', getSiteContent);
router.put('/', requireAdminAuth, updateSiteContent);
router.post('/reset', requireAdminAuth, resetSiteContent);
router.post('/upload', requireAdminAuth, uploadImage.single('image'), uploadSiteMedia);
router.post('/upload-video', requireAdminAuth, uploadVideo.single('video'), uploadSiteMedia);

module.exports = router;
