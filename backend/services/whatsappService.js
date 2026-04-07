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

  console.log(`📱 Sending WhatsApp to ${phone} from ${from}`);

  await client.messages.create({
    from: from,
    to:   `whatsapp:${phone}`,
    body: buildWhatsAppMessage(notice),
  });
};

const sendBulkWhatsApp = async (recipients, notice) => {
  const results = [];

  for (const recipient of recipients) {
    if (!recipient.phone) {
      console.log(`⚠️ No phone for ${recipient.name}`);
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
      console.log(`✅ WhatsApp sent to ${recipient.name} (${recipient.phone})`);
      results.push({
        userId:  recipient._id,
        name:    recipient.name,
        channel: 'whatsapp',
        status:  'delivered',
        sentAt:  new Date(),
      });
    } catch (err) {
      console.log(`❌ WhatsApp failed for ${recipient.name}:`, err.message);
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

  return results;
};

module.exports = { sendSingleWhatsApp, sendBulkWhatsApp };