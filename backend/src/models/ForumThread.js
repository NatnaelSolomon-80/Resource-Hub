const mongoose = require('mongoose');

const forumThreadSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Thread title is required'],
    trim: true,
    maxlength: 150
  },
  content: {
    type: String,
    required: [true, 'Thread content is required']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Study Tips', 'University Advice', 'Course Reviews', 'Internship Advice', 'Project Ideas', 'General Discussion']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  views: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

const ForumThread = mongoose.model('ForumThread', forumThreadSchema);
module.exports = ForumThread;
