const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const User = require('../models/User');
const Resource = require('../models/Resource');
const ActivityLog = require('../models/ActivityLog');

// Admin Check Middleware
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as an admin' });
  }
};

// 1. Get Overall Stats for Admin Dashboard
router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalResources = await Resource.countDocuments({ status: 'approved' });
    const pendingUploads = await Resource.countDocuments({ status: 'pending' });
    const reportedFiles = await Resource.countDocuments({ reports: { $exists: true, $not: { $size: 0 } } });

    res.json({
      totalUsers,
      totalResources,
      pendingUploads,
      reportedFiles
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. Get All Users (User Management)
router.get('/users', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. Update User Role (Admin / User)
router.put('/users/:id/role', protect, adminOnly, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.role = req.body.role || user.role;
    await user.save();

    // Log the activity
    await ActivityLog.create({
      adminId: req.user._id,
      action: 'UPDATE_ROLE',
      details: `Changed role of user ${user.name} to ${user.role}`,
      targetId: user._id,
      targetModel: 'User'
    });

    res.json({ message: 'User role updated', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 4. Ban / Unban User Uploads
router.put('/users/:id/ban', protect, adminOnly, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.isBannedUploads = !user.isBannedUploads;
    await user.save();

    await ActivityLog.create({
      adminId: req.user._id,
      action: user.isBannedUploads ? 'BAN_USER' : 'UNBAN_USER',
      details: `${user.isBannedUploads ? 'Banned' : 'Unbanned'} user ${user.name} from uploading`,
      targetId: user._id,
      targetModel: 'User'
    });

    res.json({ message: `User uploads ${user.isBannedUploads ? 'banned' : 'unbanned'}`, isBannedUploads: user.isBannedUploads });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 5. Get Activity Logs
router.get('/activities', protect, adminOnly, async (req, res) => {
  try {
    const logs = await ActivityLog.find()
      .populate('adminId', 'name email')
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
