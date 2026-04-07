const getTwilioClient = require('../config/twilioConfig');

const CATEGORY_EMOJI = {
  urgent:    '🚨',
  academic:  '🎓',
  event:     '🎉',
  placement: '💼',
  reminder:  '📚',
  general:   '📢',
};

const buildWhatsAppMessage = (notice) => {
  const emoji = CATEGORY_EMOJI[notice.category] || '📢';
  return (
    `${emoji} *NoticeHub Alert*\n\n` +
    `*${notice.title}*\n\n` +
    `${notice.body}\n\n` +
    `🔗 View: ${process.env.CLIENT_URL}/notices\n` +
    `_— NoticeHub_`
  );
};

const sendSingleWhatsApp = async ({ phone, notice }) => {
  const client = getTwilioClient();

  // Strip quotes from FROM number in case .env has quotes
  const from = (process.env.TWILIO_WHATSAPP_FROM || '').replace(/['"]/g, '').trim();

  console.log(`📱 Attempting WhatsApp to ${phone} from ${from}...`);

  try {
    const message = await client.messages.create({
      from: from,
      to:   `whatsapp:${phone}`,
      body: buildWhatsAppMessage(notice),
    });
    console.log(`✅ WhatsApp SUCCESS: ${phone} | SID: ${message.sid}`);
    return message;
  } catch (err) {
    console.error(`❌ WhatsApp ERROR for ${phone}:`, err.message);
    throw err;
  }
};

const sendBulkWhatsApp = async (recipients, notice) => {
  const results = [];
  console.log(`💬 Starting bulk WhatsApp dispatch for ${recipients.length} recipients...`);

  for (const recipient of recipients) {
    if (!recipient.phone) {
      console.log(`⚠️ No phone number for ${recipient.name}, skipping.`);
      results.push({
        userId:  recipient._id,
        name:    recipient.name,
        channel: 'whatsapp',
        status:  'failed',
        error:   'No phone number on record',
        sentAt:  new Date(),
      });
      continue;
    }

    try {
      await sendSingleWhatsApp({ phone: recipient.phone, notice });
      results.push({
        userId:  recipient._id,
        name:    recipient.name,
        channel: 'whatsapp',
        status:  'delivered',
        sentAt:  new Date(),
      });
    } catch (err) {
      results.push({
        userId:  recipient._id,
        name:    recipient.name,
        channel: 'whatsapp',
        status:  'failed',
        error:   err.message,
        sentAt:  new Date(),
      });
    }

    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  console.log(`🏁 WhatsApp dispatch finished. Success: ${results.filter(r => r.status === 'delivered').length}, Failed: ${results.filter(r => r.status === 'failed').length}`);
  return results;
};

module.exports = { sendSingleWhatsApp, sendBulkWhatsApp };