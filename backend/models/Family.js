const mongoose = require('mongoose');

const FamilySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  familyMembers: [{
    relation: { type: String, enum: ['parent', 'spouse', 'child', 'sibling'] },
    memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  }],
}, { timestamps: true });

module.exports = mongoose.model('Family', FamilySchema);
