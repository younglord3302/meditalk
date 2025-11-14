const express = require('express');
const Family = require('../models/Family');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Get family for user
router.get('/', auth, async (req, res) => {
  try {
    const family = await Family.find({ userId: req.user.id }).populate('familyMembers.memberId');
    res.json(family);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add family member
router.post('/', auth, async (req, res) => {
  const { relation, memberId } = req.body;
  if (!relation || !memberId) return res.status(400).json({ message: 'Relation and memberId required' });

  try {
    // Check if memberId is valid user
    const member = await User.findById(memberId);
    if (!member) return res.status(404).json({ message: 'Family member not found' });

    let family = await Family.findOne({ userId: req.user.id });
    if (!family) {
      family = new Family({ userId: req.user.id, familyMembers: [] });
    }

    family.familyMembers.push({ relation, memberId });
    await family.save();

    res.status(201).json(family);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update family member
router.put('/:memberId', auth, async (req, res) => {
  const { relation } = req.body;

  try {
    const family = await Family.findOne({ userId: req.user.id });
    if (!family) return res.status(404).json({ message: 'Family not found' });

    const memberIndex = family.familyMembers.findIndex(m => m.memberId.toString() === req.params.memberId);
    if (memberIndex === -1) return res.status(404).json({ message: 'Family member not found' });

    family.familyMembers[memberIndex].relation = relation || family.familyMembers[memberIndex].relation;
    await family.save();

    res.json(family);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove family member
router.delete('/:memberId', auth, async (req, res) => {
  try {
    const family = await Family.findOne({ userId: req.user.id });
    if (!family) return res.status(404).json({ message: 'Family not found' });

    family.familyMembers = family.familyMembers.filter(m => m.memberId.toString() !== req.params.memberId);
    await family.save();

    res.json({ message: 'Family member removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
