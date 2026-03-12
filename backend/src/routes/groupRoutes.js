const express = require('express');
const router = express.Router();
const { 
  getGroups, 
  getGroup, 
  createGroup, 
  joinGroup, 
  addUserToGroup, 
  acceptInvite,
  rejectInvite,
  leaveGroup,
  getGroupChat, 
  saveMessage, 
  editMessage, 
  deleteMessage, 
  reactMessage 
} = require('../controllers/groupController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
  .get(getGroups)
  .post(protect, createGroup);

router.route('/:id')
  .get(protect, getGroup);

router.put('/:id/join', protect, joinGroup);
router.post('/:id/add-user', protect, addUserToGroup);
router.post('/:id/accept', protect, acceptInvite);
router.post('/:id/reject', protect, rejectInvite);
router.post('/:id/leave', protect, leaveGroup);

router.route('/:id/chat')
  .get(protect, getGroupChat)
  .post(protect, upload.single('file'), saveMessage);

router.route('/:id/chat/:messageId')
  .put(protect, editMessage)
  .delete(protect, deleteMessage);

router.post('/:id/chat/:messageId/react', protect, reactMessage);

module.exports = router;
