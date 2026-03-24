const Group = require('../models/Group');
const crypto = require('crypto');

// @desc    Get groups context for user
// @route   GET /api/groups
// @access  Private
const getMyGroups = async (req, res) => {
  try {
    const groups = await Group.find({ members: req.user._id }).populate('admin', 'name').populate('members', 'name points');
    res.status(200).json(groups);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a new group
// @route   POST /api/groups
// @access  Private
const createGroup = async (req, res) => {
  const { name } = req.body;

  try {
    const inviteCode = crypto.randomBytes(4).toString('hex'); // 8 char hex

    const group = await Group.create({
      name,
      admin: req.user._id,
      members: [req.user._id],
      inviteCode,
    });

    res.status(201).json(group);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Join a group with invite code
// @route   POST /api/groups/join
// @access  Private
const joinGroup = async (req, res) => {
  const { inviteCode } = req.body;

  try {
    const group = await Group.findOne({ inviteCode });

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    if (group.members.includes(req.user._id)) {
      return res.status(400).json({ message: 'Already a member of this group' });
    }

    group.members.push(req.user._id);
    await group.save();

    res.status(200).json(group);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getMyGroups,
  createGroup,
  joinGroup,
};
