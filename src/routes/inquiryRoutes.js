const express = require('express');
const {
  listInquiries,
  createInquiry,
  updateInquiry,
  deleteInquiry,
} = require('../controllers/inquiryController');
const { requireAdminAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', requireAdminAuth, listInquiries);
router.post('/', createInquiry);
router.patch('/:id', requireAdminAuth, updateInquiry);
router.delete('/:id', requireAdminAuth, deleteInquiry);

module.exports = router;
