const express = require('express');
const MedicalRecord = require('../models/MedicalRecord');
const auth = require('../middleware/auth');

const router = express.Router();

// Get medical records for user
router.get('/', auth, async (req, res) => {
  try {
    const records = await MedicalRecord.find({ userId: req.user.id });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add medical record
router.post('/', auth, async (req, res) => {
  const { type, data } = req.body;
  if (!type || !data) return res.status(400).json({ message: 'Type and data required' });

  try {
    const record = new MedicalRecord({ userId: req.user.id, type, data });
    await record.save();
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update record
router.put('/:id', auth, async (req, res) => {
  const { type, data } = req.body;

  try {
    const record = await MedicalRecord.findById(req.params.id);
    if (!record || record.userId.toString() !== req.user.id) return res.status(404).json({ message: 'Record not found' });

    record.type = type || record.type;
    record.data = data || record.data;
    await record.save();

    res.json(record);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete record
router.delete('/:id', auth, async (req, res) => {
  try {
    const record = await MedicalRecord.findById(req.params.id);
    if (!record || record.userId.toString() !== req.user.id) return res.status(404).json({ message: 'Record not found' });

    await record.remove();
    res.json({ message: 'Record deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
