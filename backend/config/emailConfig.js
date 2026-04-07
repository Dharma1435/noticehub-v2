const nodemailer = require('nodemailer');

// Reusable Nodemailer transporter
const transporter = nodemailer.createTransport({
  host:       process.env.EMAIL_HOST,
  port:       Number(process.env.EMAIL_PORT) || 465,
  secure:     Number(process.env.EMAIL_PORT) === 465, // true for 465, false for 587
  requireTLS: Number(process.env.EMAIL_PORT) === 587,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false, // allow self-signed certs
  },
  connectionTimeout: 10000, // 10 seconds timeout
});

// Verify connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ SMTP Transporter Error:', error.message);
  } else {
    console.log('✅ SMTP Transporter is ready to send emails');
  }
});

module.exports = transporter;
