const Notice = require('../models/Notice');
const Group = require('../models/Group');
const User = require('../models/User');
const emailService = require('./emailService');
const whatsappService = require('./whatsappService');


const resolveRecipients = async (targetGroups) => {
  let recipients;

  if (!targetGroups || targetGroups.length === 0) {
    recipients = await User.find({ role: 'student' });
  } else {
    const groups = await Group.find({ _id: { $in: targetGroups } }).populate('members');
    const recipientMap = {};
    groups.forEach((group) => {
      group.members.forEach((member) => {
        recipientMap[member._id.toString()] = member;
      });
    });
    recipients = Object.values(recipientMap);
  }

  console.log(`📋 Total recipients found: ${recipients.length}`);
  recipients.forEach(r => console.log(`  → ${r.name} | phone: ${r.phone || 'NO PHONE'}`));

  return recipients;
};

const dispatchNoticeChannels = async (notice) => {
  try {
    const recipients = await resolveRecipients(notice.targetGroups);
    const deliveryLog = [];

    // ─── Email Channel ───
    if (notice.channels.email) {
      try {
        const emailRecipients = recipients.filter((u) => u.email);
        const emailResults = await emailService.sendBulkEmails(emailRecipients, notice);
        deliveryLog.push(...emailResults.map((r) => ({
          user: r.userId,
          name: r.name,
          channel: 'email',
          status: r.status,
          error: r.error,
          sentAt: r.sentAt,
        })));
      } catch (err) {
        console.error('❌ Email dispatch failed:', err.message);
      }
    }

    // ─── WhatsApp Channel ───
    if (notice.channels.whatsapp) {
      try {
        const waRecipients = recipients.filter((u) => u.phone);
        const waResults = await whatsappService.sendBulkWhatsApp(waRecipients, notice);
        deliveryLog.push(...waResults.map((r) => ({
          user: r.userId,
          name: r.name,
          channel: 'whatsapp',
          status: r.status,
          error: r.error,
          sentAt: r.sentAt,
        })));
      } catch (err) {
        console.error('❌ WhatsApp dispatch failed:', err.message);
      }
    }

    // ─── Portal Channel ───
    if (notice.channels.portal) {
      recipients.forEach((u) => {
        deliveryLog.push({
          user: u._id,
          name: u.name,
          channel: 'portal',
          status: 'delivered',
          sentAt: new Date(),
        });
      });
    }

    // Update notice with delivery results
    await Notice.findByIdAndUpdate(notice._id, {
      $push: { deliveryLog: { $each: deliveryLog } },
    });

    console.log(`🚀 Dispatch summary for "${notice.title}":`);
    console.log(`   - Email: ${deliveryLog.filter(l => l.channel === 'email' && l.status === 'delivered').length} sent, ${deliveryLog.filter(l => l.channel === 'email' && l.status === 'failed').length} failed`);
    console.log(`   - WhatsApp: ${deliveryLog.filter(l => l.channel === 'whatsapp' && l.status === 'delivered').length} sent, ${deliveryLog.filter(l => l.channel === 'whatsapp' && l.status === 'failed').length} failed`);

  } catch (err) {
    console.error(`❌ Background Dispatch Error for notice ${notice._id}:`, err.message);
  }
};

const createNotice = async ({ title, body, category, targetGroups, channels, scheduledAt, createdBy }) => {
  const isScheduled = Boolean(scheduledAt);

  const notice = await Notice.create({
    title, body, category, targetGroups, channels, createdBy,
    status: isScheduled ? 'scheduled' : 'draft',
    scheduledAt: scheduledAt || null,
  });

  if (!isScheduled) {
    // 🔥 DISPATCH IN BACKGROUND - DO NOT AWAIT
    dispatchNoticeChannels(notice).catch(err => 
      console.error('Unhandled background dispatch error:', err)
    );
  }

  return notice;
};

const getNotices = async ({ role, userGroups, category, status, page = 1, limit = 15 }) => {
  const filter = {};
  if (category) filter.category = category;

  if (role === 'admin' || role === 'staff') {
    if (status) filter.status = status;
  } else {
    filter.status = 'sent';
    filter.$or = [
      { targetGroups: { $in: userGroups || [] } },
      { targetGroups: { $size: 0 } },
    ];
  }

  const total = await Notice.countDocuments(filter);
  const notices = await Notice.find(filter)
    .populate('createdBy', 'name')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  return { notices, total, page: Number(page), pages: Math.ceil(total / limit) };
};

const getNoticeById = async (noticeId, userId, role) => {
  const notice = await Notice.findById(noticeId).populate('createdBy', 'name');
  if (!notice) throw new Error('Notice not found');

  if (role === 'student' && !notice.readBy.includes(userId)) {
    notice.readBy.push(userId);
    await notice.save();
  }

  return notice;
};

const resendNotice = async (noticeId) => {
  const notice = await Notice.findById(noticeId);
  if (!notice) throw new Error('Notice not found');

  const log = await dispatchNoticeChannels(notice);
  notice.status = 'sent';
  notice.sentAt = new Date();
  await notice.save();

  return { message: 'Notice resent successfully', log };
};

const toggleSaveNotice = async (noticeId, userId) => {
  const notice = await Notice.findById(noticeId);
  if (!notice) throw new Error('Notice not found');

  const alreadySaved = notice.savedBy.includes(userId);
  if (alreadySaved) {
    notice.savedBy = notice.savedBy.filter((id) => id.toString() !== userId.toString());
  } else {
    notice.savedBy.push(userId);
  }
  await notice.save();

  return { saved: !alreadySaved };
};

const getDashboardStats = async () => {
  const total = await Notice.countDocuments();
  const sent = await Notice.countDocuments({ status: 'sent' });
  const pending = await Notice.countDocuments({ status: 'scheduled' });

  const allSentNotices = await Notice.find({ status: 'sent' });

  let emailDelivered = 0, emailFailed = 0;
  let waDelivered = 0, waFailed = 0;

  allSentNotices.forEach((notice) => {
    notice.deliveryLog.forEach((log) => {
      if (log.channel === 'email') { log.status === 'delivered' ? emailDelivered++ : emailFailed++; }
      if (log.channel === 'whatsapp') { log.status === 'delivered' ? waDelivered++ : waFailed++; }
    });
  });

  return { total, sent, pending, emailDelivered, emailFailed, waDelivered, waFailed };
};

const dispatchScheduledNotices = async () => {
  const now = new Date();
  const dueNotices = await Notice.find({ status: 'scheduled', scheduledAt: { $lte: now } });

  for (const notice of dueNotices) {
    try {
      await dispatchNoticeChannels(notice);
      notice.status = 'sent';
      notice.sentAt = now;
      await notice.save();
      console.log(`✅ Scheduled notice dispatched: ${notice.title}`);
    } catch (err) {
      notice.status = 'failed';
      await notice.save();
      console.error(`❌ Failed: ${notice._id}:`, err.message);
    }
  }
};

const getSavedNoticesService = async (userId) => {
  try {
    const notices = await Notice.find({
      savedBy: userId,
      status: 'sent',
    })
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 });

    return {
      notices,
      total: notices.length,
    };
  } catch (error) {
    throw new Error(error.message);
  }
};


const getUnreadNotices = async (userId, userGroups) => {
  const filter = {
    status: 'sent',
    readBy: { $nin: [userId] },
    $or: [
      { targetGroups: { $in: userGroups || [] } },
      { targetGroups: { $size: 0 } },
    ],
  };

  const notices = await Notice.find(filter)
    .populate('createdBy', 'name')
    .sort({ createdAt: -1 });

  return { notices, total: notices.length };
};

const markAllAsRead = async (userId, userGroups) => {
  const filter = {
    status: 'sent',
    readBy: { $nin: [userId] },
    $or: [
      { targetGroups: { $in: userGroups || [] } },
      { targetGroups: { $size: 0 } },
    ],
  };

  await Notice.updateMany(filter, { $addToSet: { readBy: userId } });
  return { message: 'All notices marked as read' };
};

const markAsRead = async (noticeId, userId) => {
  const notice = await Notice.findById(noticeId);
  if (!notice) throw new Error('Notice not found');

  if (!notice.readBy.includes(userId)) {
    notice.readBy.push(userId);
    await notice.save();
  }
  return { success: true };
};

module.exports = {
  createNotice,
  getNotices,
  getNoticeById,
  resendNotice,
  toggleSaveNotice,
  getDashboardStats,
  dispatchScheduledNotices,
  getSavedNoticesService,
  getUnreadNotices,
  markAllAsRead,
  markAsRead,
};
