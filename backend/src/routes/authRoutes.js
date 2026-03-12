const express = require('express');
const router = express.Router();
const { register, login, getProfile, updateProfile, uploadProfilePicture, googleLogin, getAllUsers } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleLogin);
router.get('/profile', protect, getProfile);
router.get('/users', protect, getAllUsers);
router.put('/profile', protect, updateProfile);
router.post('/profile/picture', protect, upload.single('file'), uploadProfilePicture);

module.exports = router;

