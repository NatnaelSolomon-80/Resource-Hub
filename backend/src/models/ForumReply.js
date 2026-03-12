const mongoose = require('mongoose');

const forumReplySchema = new mongoose.Schema({
  thread: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ForumThread',
    required: true
  },
  content: {
    type: String,
    required: [true, 'Reply content is required']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  voiceMemoUrl: {
    type: String,
    default: null
  }
}, { timestamps: true });

const ForumReply = mongoose.model('ForumReply', forumReplySchema);
module.exports = ForumReply;
