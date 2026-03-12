const express = require('express');
const router = express.Router();
const { getThreads, getThread, createThread, replyToThread } = require('../controllers/forumController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware'); // Assuming we have an upload middleware

router.route('/')
  .get(getThreads)
  .post(protect, createThread);

router.route('/:id')
  .get(getThread);

router.post('/:id/reply', protect, upload.single('voiceMemo'), replyToThread);

module.exports = router;
