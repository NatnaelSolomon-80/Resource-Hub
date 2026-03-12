const ForumThread = require('../models/ForumThread');
const ForumReply = require('../models/ForumReply');

// @desc    Get all forum threads
// @route   GET /api/forum/threads
// @access  Public
const getThreads = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    
    const threads = await ForumThread.find(query)
      .populate('author', 'firstName lastName')
      .sort('-createdAt');
      
    res.status(200).json(threads);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get a single thread with replies
// @route   GET /api/forum/threads/:id
// @access  Public
const getThread = async (req, res) => {
  try {
    const thread = await ForumThread.findById(req.params.id)
      .populate('author', 'firstName lastName');
      
    if (!thread) {
      return res.status(404).json({ message: 'Thread not found' });
    }

    // Increment views
    thread.views += 1;
    await thread.save();

    const replies = await ForumReply.find({ thread: thread._id })
      .populate('author', 'firstName lastName')
      .sort('createdAt');

    res.status(200).json({ thread, replies });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create a new thread
// @route   POST /api/forum/threads
// @access  Private
const createThread = async (req, res) => {
  try {
    const { title, content, category } = req.body;

    const thread = await ForumThread.create({
      title,
      content,
      category,
      author: req.user._id
    });

    res.status(201).json(thread);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Reply to a thread
// @route   POST /api/forum/threads/:id/reply
// @access  Private
const replyToThread = async (req, res) => {
  try {
    const { content } = req.body;
    let voiceMemoUrl = null;

    if (req.file) {
      voiceMemoUrl = `/uploads/${req.file.filename}`;
    }

    const reply = await ForumReply.create({
      thread: req.params.id,
      content: content || '', // Might be empty if it's just a voice memo
      author: req.user._id,
      voiceMemoUrl
    });

    const populatedReply = await reply.populate('author', 'firstName lastName');

    res.status(201).json(populatedReply);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getThreads,
  getThread,
  createThread,
  replyToThread
};
