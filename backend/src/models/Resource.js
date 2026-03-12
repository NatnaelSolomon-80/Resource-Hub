const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Resource title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Resource description is required'],
    trim: true
  },
  type: {
    type: String,
    enum: ['Lecture Notes', 'Past Exams', 'Assignments', 'Study Guides', 'Projects', 'Other'],
    default: 'Other'
  },
  category: {
    type: String,
    required: [true, 'Category is required']
  },
  university: {
    type: String,
    required: [true, 'University is required']
  },
  department: {
    type: String,
    required: [true, 'Department is required']
  },
  yearOfStudy: {
    type: String,
    required: [true, 'Year of study is required']
  },
  fileUrl: {
    type: String,
    required: [true, 'File URL/Path is required']
  },
  fileName: {
    type: String,
    required: [true, 'Original file name is required']
  },
  fileSize: {
    type: Number,
    required: true
  },
  mimeType: {
    type: String,
    required: true
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  downloads: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  reports: [{
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: {
      type: String,
      required: true
    },
    reportedAt: {
      type: Date,
      default: Date.now
    }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Resource', resourceSchema);