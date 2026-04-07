const mongoose = require('mongoose');

const deliveryLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String },
  channel: { type: String, enum: ['email', 'whatsapp', 'sms', 'portal'] },
  status: { type: String, enum: ['delivered', 'pending', 'failed'], default: 'pending' },
  sentAt: { type: Date },
  error: { type: String },
});

const noticeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    body: { type: String, required: true },
    category: { type: String, enum: ['academic', 'event', 'urgent', 'placement', 'reminder', 'general'], default: 'general' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetGroups: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Group' }],
    channels: {
      email: { type: Boolean, default: true },
      whatsapp: { type: Boolean, default: false },
      portal: { type: Boolean, default: true },
    },
    status: { type: String, enum: ['draft', 'scheduled', 'sent', 'failed'], default: 'draft' },
    scheduledAt: { type: Date },
    sentAt: { type: Date },
    deliveryLog: [deliveryLogSchema],
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    savedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    attachment: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notice', noticeSchema);