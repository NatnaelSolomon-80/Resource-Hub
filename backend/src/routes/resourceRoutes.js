const express = require('express');
const router = express.Router();
const { 
    uploadResource, 
    getResources, 
    getResourceById, 
    getMyResources, 
    deleteResource,
    downloadResource,
    reportResource,
    updateResourceStatus,
    getAdminResources,
    toggleUserBan,
    getAdminStats
} = require('../controllers/resourceController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Public routes
router.get('/', getResources);
router.get('/:id', getResourceById);

// Protected routes (require user to be logged in)
router.post('/', protect, upload.single('file'), uploadResource);
router.get('/user/me', protect, getMyResources);
router.get('/download/:id', protect, downloadResource);
router.post('/:id/report', protect, reportResource);
router.delete('/:id', protect, deleteResource);

// Admin routes (we check role inside the controller for now, though a middleware is better)
router.get('/admin/all', protect, getAdminResources);
router.get('/admin/stats', protect, getAdminStats);
router.put('/admin/:id/status', protect, updateResourceStatus);
router.put('/admin/users/:id/ban', protect, toggleUserBan);

module.exports = router;