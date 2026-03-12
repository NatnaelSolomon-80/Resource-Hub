const StudyGroup = require('../models/StudyGroup');
const ChatMessage = require('../models/ChatMessage');
const Notification = require('../models/Notification');

// @desc    Get all study groups
// @route   GET /api/groups
// @access  Public
const getGroups = async (req, res) => {
  try {
    const groups = await StudyGroup.find()
      .populate('admin', 'firstName lastName')
      .populate('members', 'firstName lastName').populate('pendingMembers', 'firstName lastName');
    res.status(200).json(groups);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get a single study group
// @route   GET /api/groups/:id
// @access  Private
const getGroup = async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.id)
      .populate('admin', 'firstName lastName')
      .populate('members', 'firstName lastName').populate('pendingMembers', 'firstName lastName');

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    res.status(200).json(group);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create a new study group
// @route   POST /api/groups
// @access  Private
const createGroup = async (req, res) => {
  try {
    const { name, description, category, isPrivate } = req.body;

    const group = await StudyGroup.create({
      name,
      description,
      category,
      isPrivate,
      admin: req.user._id,
      members: [req.user._id] // Admin is automatically a member
    });

    res.status(201).json(group);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Join a study group
// @route   PUT /api/groups/:id/join
// @access  Private
const joinGroup = async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    if (group.members.includes(req.user._id)) {
      return res.status(400).json({ message: 'Already a member' });
    }

    group.members.push(req.user._id);
    await group.save();

    res.status(200).json(group);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Invite a user to study group
// @route   POST /api/groups/:id/add-user
// @access  Private
const addUserToGroup = async (req, res) => {
  try {
    const { userId } = req.body;
    const group = await StudyGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    if (group.members.includes(userId)) {
      return res.status(400).json({ message: 'User is already a member' });
    }

    if (group.pendingMembers && group.pendingMembers.includes(userId)) {
      return res.status(400).json({ message: 'User is already invited' });
    }

    if (!group.pendingMembers) group.pendingMembers = [];
    group.pendingMembers.push(userId);
    await group.save();

    await Notification.create({
      recipient: userId,
      sender: req.user._id,
      type: 'group_invite',
      group: group._id,
      message: `${req.user.firstName} ${req.user.lastName} invited you to join ${group.name}`
    });

    res.status(200).json(group);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Accept group invitation
// @route   POST /api/groups/:id/accept
// @access  Private
const acceptInvite = async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    if (!group.pendingMembers || !group.pendingMembers.includes(req.user._id)) {
      return res.status(400).json({ message: 'No pending invitation found for this user' });
    }

    // Remove from pending, add to members
    group.pendingMembers = group.pendingMembers.filter(id => id.toString() !== req.user._id.toString());
    group.members.push(req.user._id);
    await group.save();

    res.status(200).json({ message: 'Invitation accepted successfully', group });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Reject group invitation
// @route   POST /api/groups/:id/reject
// @access  Private
const rejectInvite = async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    if (!group.pendingMembers || !group.pendingMembers.includes(req.user._id)) {
      return res.status(400).json({ message: 'No pending invitation found for this user' });
    }

    group.pendingMembers = group.pendingMembers.filter(id => id.toString() !== req.user._id.toString());
    await group.save();

    res.status(200).json({ message: 'Invitation rejected' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Leave a group
// @route   POST /api/groups/:id/leave
// @access  Private
const leaveGroup = async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    if (!group.members.includes(req.user._id)) {
      return res.status(400).json({ message: 'You are not a member of this group' });
    }

    if (group.admin.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Admin cannot leave the group. Reassign admin or delete the group.' });
    }

    group.members = group.members.filter(id => id.toString() !== req.user._id.toString());
    await group.save();

    res.status(200).json({ message: 'Left the group successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get chat messages for a group
// @route   GET /api/groups/:id/chat
// @access  Private
const getGroupChat = async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    // Optional: check if user is a member
    if (!group.members.includes(req.user._id) && String(group.admin) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Access denied: Must be a group member' });
    }

    const messages = await ChatMessage.find({ group: req.params.id })
      .populate('sender', 'firstName lastName').populate({ path: 'replyTo', populate: { path: 'sender', select: 'firstName lastName' } })
      .sort('createdAt');

    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Save a chat message to DB
// @route   POST /api/groups/:id/chat
// @access  Private
const saveMessage = async (req, res) => {
  try {
    const { content, type } = req.body;
    let fileUrl = null;

    if (req.file) {
      fileUrl = `/uploads/${req.file.filename}`;
    }

    let message = await ChatMessage.create({
      group: req.params.id,
      sender: req.user._id,
      content: content || '',
      type: type || 'text',
      fileUrl,
      replyTo: req.body.replyTo || null
    });
    if (req.body.replyTo) { message = await message.populate({ path: 'replyTo', populate: { path: 'sender', select: 'firstName lastName' } }); }

    const populatedMessage = await message.populate('sender', 'firstName lastName');

    res.status(201).json(populatedMessage);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const editMessage = async (req, res) => {
  try {
    const msg = await ChatMessage.findOne({ _id: req.params.messageId, group: req.params.id });
    if (!msg) return res.status(404).json({ message: 'Not found' });
    if (String(msg.sender) !== String(req.user._id)) return res.status(403).json({
      message: 'Unauthorized'
    });
    msg.content = req.body.content;
    msg.isEdited = true;
    await msg.save();
    let popMsg = await msg.populate('sender', 'firstName lastName');
    if (msg.replyTo) popMsg = await popMsg.populate({ path: 'replyTo', populate: { path: 'sender', select: 'firstName lastName' } });
    res.status(200).json(popMsg);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteMessage = async (req, res) => {
  try {
    const msg = await ChatMessage.findOne({ _id: req.params.messageId, group: req.params.id });
    if (!msg) return res.status(404).json({ message: 'Not found' });
    if (String(msg.sender) !== String(req.user._id)) return res.status(403).json({ message: 'Unauthorized' });
    await msg.deleteOne();
    res.status(200).json({ messageId: req.params.messageId });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const reactMessage = async (req, res) => {
  try {
    const msg = await ChatMessage.findOne({ _id: req.params.messageId, group: req.params.id });
    if (!msg) return res.status(404).json({ message: 'Not found' });
    const { emoji } = req.body;
    const existing = msg.reactions.find(r => r.emoji === emoji);
    if (existing) {
      const idx = existing.users.indexOf(req.user._id);
      if (idx > -1) {
        existing.users.splice(idx, 1);
        if (existing.users.length === 0) msg.reactions = msg.reactions.filter(r => r.emoji !== emoji);
      } else existing.users.push(req.user._id);
    } else msg.reactions.push({ emoji, users: [req.user._id] });
    await msg.save();
    let popMsg = await msg.populate('sender', 'firstName lastName');
    if (msg.replyTo) popMsg = await popMsg.populate({ path: 'replyTo', populate: { path: 'sender', select: 'firstName lastName' } });
    res.status(200).json(popMsg);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  editMessage,
  deleteMessage,
  reactMessage,
  getGroups,
  getGroup,
  createGroup,
  joinGroup,
  addUserToGroup,
  acceptInvite,
  rejectInvite,
  leaveGroup,
  getGroupChat,
  saveMessage
};
