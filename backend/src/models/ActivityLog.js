const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  adminId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  action: {
    type: String,
    required: true
  },
  details: {
    type: String,
    required: true
  },
  targetId: {
    type: mongoose.Schema.Types.ObjectId,
    required: false
  },
  targetModel: {
    type: String,
    enum: ['User', 'Resource', 'ForumThread', 'ForumReply', 'StudyGroup'],
    required: false
  }
}, { timestamps: true });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
