const transporter = require('../config/emailConfig');

// ─── Build HTML email template ────────────────────────────────
const buildEmailTemplate = (notice) => {
  const badgeColors = {
    urgent: { bg: '#FAECE7', color: '#993C1D' },
    academic: { bg: '#E6F1FB', color: '#185FA5' },
    event: { bg: '#E1F5EE', color: '#0F6E56' },
    placement: { bg: '#EAF3DE', color: '#3B6D11' },
    reminder: { bg: '#FAEEDA', color: '#854F0B' },
    general: { bg: '#F1EFE8', color: '#5F5E5A' },
  };

  const badge = badgeColors[notice.category] || badgeColors.general;

  return `
    <!DOCTYPE html>
    <html>
    <head><meta charset="UTF-8"></head>
    <body style="margin:0;padding:0;background:#f4f4f4;font-family:'Segoe UI',sans-serif;">
      <div style="max-width:600px;margin:30px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">

        <!-- Header -->
        <div style="background:#0F6E56;padding:28px 32px;">
          <h1 style="color:#E1F5EE;margin:0;font-size:22px;">NoticeHub</h1>
          <p style="color:#9FE1CB;margin:6px 0 0;font-size:13px;">Digital Notice System</p>
        </div>

        <!-- Body -->
        <div style="padding:28px 32px;">
          <span style="display:inline-block;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:600;background:${badge.bg};color:${badge.color};margin-bottom:16px;">
            ${notice.category.toUpperCase()}
          </span>
          <h2 style="color:#1a1a1a;font-size:20px;margin:0 0 14px;">${notice.title}</h2>
          <p style="color:#444;line-height:1.7;font-size:15px;">${notice.body.replace(/\n/g, '<br>')}</p>
          <a href="${process.env.CLIENT_URL}/notices"
             style="display:inline-block;margin-top:22px;padding:10px 24px;background:#0F6E56;color:#fff;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;">
            View on Portal →
          </a>
        </div>

        <!-- Footer -->
        <div style="background:#f9f9f9;padding:18px 32px;border-top:1px solid #eee;text-align:center;">
          <p style="color:#999;font-size:12px;margin:0;">
            You received this because you are subscribed to NoticeHub alerts.<br/>
            © ${new Date().getFullYear()} NoticeHub — Digital Notice System
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// ─── Send email to a single recipient ────────────────────────
const sendSingleEmail = async ({ to, notice }) => {
  console.log(`📧 Attempting to send email to: ${to}...`);
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject: `[NoticeHub] ${notice.title}`,
      html: buildEmailTemplate(notice),
    });
    console.log(`✅ Email sent to ${to}: ${info.messageId}`);
    return info;
  } catch (err) {
    console.error(`❌ Email failed for ${to}:`, err.message);
    throw err;
  }
};

// ─── Send emails in bulk (with small delay to avoid rate limits) ──
const sendBulkEmails = async (recipients, notice) => {
  const results = [];
  console.log(`✉️  Starting bulk email dispatch for ${recipients.length} recipients...`);

  for (const recipient of recipients) {
    try {
      await sendSingleEmail({ to: recipient.email, notice });

      results.push({
        userId: recipient._id,
        name: recipient.name,
        channel: 'email',
        status: 'delivered',
        sentAt: new Date(),
      });
    } catch (err) {
      results.push({
        userId: recipient._id,
        name: recipient.name,
        channel: 'email',
        status: 'failed',
        error: err.message,
        sentAt: new Date(),
      });
    }

    // Small delay to avoid SMTP rate limits
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  console.log(`🏁 Email dispatch finished. Success: ${results.filter(r => r.status === 'delivered').length}, Failed: ${results.filter(r => r.status === 'failed').length}`);
  return results;
};

module.exports = {
  sendSingleEmail,
  sendBulkEmails,
};
