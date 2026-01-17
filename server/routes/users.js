const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get user profile by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('connections', 'firstName lastName userType specialty');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { bio, location, specialty, school, graduationYear, certifications } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (bio !== undefined) user.bio = bio;
    if (location !== undefined) user.location = location;
    if (specialty !== undefined) user.specialty = specialty;
    if (school !== undefined) user.school = school;
    if (graduationYear !== undefined) user.graduationYear = graduationYear;
    if (certifications !== undefined) user.certifications = certifications;

    await user.save();

    res.json({ user: await User.findById(user._id).select('-password') });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Search users
router.get('/', auth, async (req, res) => {
  try {
    const { search, userType, specialty } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    if (userType) {
      query.userType = userType;
    }

    if (specialty) {
      query.specialty = { $regex: specialty, $options: 'i' };
    }

    const users = await User.find(query)
      .select('-password')
      .limit(50);

    res.json({ users });
  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add connection
router.post('/connect/:id', auth, async (req, res) => {
  try {
    const targetUserId = req.params.id;

    if (targetUserId === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot connect with yourself' });
    }

    const user = await User.findById(req.user._id);
    const targetUser = await User.findById(targetUserId);

    if (!targetUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.connections.includes(targetUserId)) {
      return res.status(400).json({ message: 'Already connected' });
    }

    user.connections.push(targetUserId);
    targetUser.connections.push(req.user._id);

    await user.save();
    await targetUser.save();

    res.json({ message: 'Connection added successfully' });
  } catch (error) {
    console.error('Add connection error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove connection
router.delete('/connect/:id', auth, async (req, res) => {
  try {
    const targetUserId = req.params.id;

    const user = await User.findById(req.user._id);
    const targetUser = await User.findById(targetUserId);

    if (!targetUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.connections = user.connections.filter(id => id.toString() !== targetUserId);
    targetUser.connections = targetUser.connections.filter(id => id.toString() !== req.user._id.toString());

    await user.save();
    await targetUser.save();

    res.json({ message: 'Connection removed successfully' });
  } catch (error) {
    console.error('Remove connection error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
