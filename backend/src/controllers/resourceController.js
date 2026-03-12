const Resource = require('../models/Resource');
const path = require('path');
const fs = require('fs');

// @desc    Upload a new resource
// @route   POST /api/resources
// @access  Private
exports.uploadResource = async (req, res) => {
  try {
    // Check if user is banned from uploading
    const uploader = await require('../models/User').findById(req.user._id);
    if (uploader && uploader.isBannedUploads) {
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(403).json({ message: 'You have been banned from uploading resources.' });
    }

    // Check if file is uploaded
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    const { title, description, category, university, department, yearOfStudy, type } = req.body;

    // Validate required fields
    if (!title || !description || !category || !university || !department || !yearOfStudy || !type) {
      // Clean up uploaded file if validation fails
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const resource = await Resource.create({
      title,
      description,
      category,
      university,
      department,
      yearOfStudy,
      type,
      fileUrl: `/uploads/${req.file.filename}`,
      fileName: req.file.originalname,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      uploadedBy: req.user._id, // from auth middleware
      status: req.user.role === 'admin' ? 'approved' : 'pending'
    });

    res.status(201).json(resource);
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path); // cleanup on error
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all resources (with optional filters)
// @route   GET /api/resources
// @access  Public
exports.getResources = async (req, res) => {
  try {
    const { university, department, yearOfStudy, category, search, type } = req.query;
    let query = {};

    if (university) query.university = university;
    if (department) query.department = department;
    if (yearOfStudy) query.yearOfStudy = yearOfStudy;
    if (category) query.category = category;
    if (type) query.type = type;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Only return approved resources for public view
    // (If we want admins to see pending here, we could check req.user, 
    // but the route is public, so we'll just show approved).
    query.status = 'approved';

    const resources = await Resource.find(query)
      .populate('uploadedBy', 'firstName lastName university warningBadge')
      .sort({ createdAt: -1 });

    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single resource by ID
// @route   GET /api/resources/:id
// @access  Public
exports.getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id)
      .populate('uploadedBy', 'firstName lastName university');

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Increment views safely
    resource.views += 1;
    await resource.save();

    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get resources uploaded by current user
// @route   GET /api/resources/user/me
// @access  Private
exports.getMyResources = async (req, res) => {
  try {
    const resources = await Resource.find({ uploadedBy: req.user._id })
      .sort({ createdAt: -1 });

    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a resource
// @route   DELETE /api/resources/:id
// @access  Private
exports.deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Ensure the user deleting is the owner or an admin
    if (resource.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this resource' });
    }

    // Delete file from filesystem
    const filePath = path.join(__dirname, '../../', resource.fileUrl);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await resource.deleteOne();

    res.json({ message: 'Resource removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Download resource (increments download count)
// @route  GET /api/resources/download/:id
// @access Public routes
exports.downloadResource = async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);
        
        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }

        // Increment downloads
        resource.downloads += 1;
        await resource.save();

        const filePath = path.join(__dirname, '../../', resource.fileUrl);
        
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ message: 'File file not found on server' });
        }

        res.download(filePath, resource.fileName); 
    } catch(error) {
        res.status(500).json({ message: error.message });
    }
}

// @desc    Report a resource
// @route   POST /api/resources/:id/report
// @access  Private
exports.reportResource = async (req, res) => {
  try {
    const { reason } = req.body;
    if (!reason) {
      return res.status(400).json({ message: 'Reason is required' });
    }

    const resource = await Resource.findById(req.params.id).populate('uploadedBy');
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Check if user already reported
    const alreadyReported = resource.reports.find(r => r.reportedBy.toString() === req.user._id.toString());
    if (alreadyReported) {
      return res.status(400).json({ message: 'You have already reported this resource' });
    }

    resource.reports.push({
      reportedBy: req.user._id,
      reason
    });

    await resource.save();

    const uploader = await require('../models/User').findById(resource.uploadedBy._id);
    if (uploader) {
      uploader.reportedCount += 1;
      if (uploader.reportedCount >= 3) {
        uploader.warningBadge = true;
      }
      await uploader.save();
    }

    res.status(200).json({ message: 'Resource reported successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Admin: Change resource status
// @route   PUT /api/admin/resources/:id/status
// @access  Private/Admin
const ActivityLog = require('../models/ActivityLog');

exports.updateResourceStatus = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { status } = req.body;
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    resource.status = status;
    await resource.save();

    await ActivityLog.create({
      adminId: req.user._id,
      action: status === 'approved' ? 'APPROVE_RESOURCE' : 'REJECT_RESOURCE',
      details: `${status === 'approved' ? 'Approved' : 'Rejected'} resource "${resource.title}"`,
      targetId: resource._id,
      targetModel: 'Resource'
    });

    res.status(200).json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Admin: Get all resources (including pending/rejected)
// @route   GET /api/admin/resources
// @access  Private/Admin
exports.getAdminResources = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    const { status } = req.query;
    let query = {};
    if (status) query.status = status;

    const resources = await Resource.find(query)
      .populate('uploadedBy', 'firstName lastName email reportedCount warningBadge')
      .sort({ createdAt: -1 });

    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Admin: Toggle user upload ban

// @route   PUT /api/admin/users/:id/ban
// @access  Private/Admin
exports.toggleUserBan = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const user = await require('../models/User').findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const updatedUser = await require('../models/User').findByIdAndUpdate(
      req.params.id, 
      { isBannedUploads: !user.isBannedUploads },
      { new: true, runValidators: false }
    );

    res.status(200).json({ message: `User upload privileges ${updatedUser.isBannedUploads ? 'revoked' : 'restored'}` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Admin: Get count of pending items
// @route   GET /api/admin/stats
// @access  Private/Admin
exports.getAdminStats = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const pendingCount = await Resource.countDocuments({ status: 'pending' });
    // Resources with at least one report
    const reportedResources = await Resource.countDocuments({ 'reports.0': { $exists: true }, status: { $ne: 'rejected' } });

    res.status(200).json({ pendingCount, reportedCount: reportedResources });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};