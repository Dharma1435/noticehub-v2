const twilio = require('twilio');

let _client = null;

const getTwilioClient = () => {
  // Strip any accidental quotes from env values
  const sid   = (process.env.TWILIO_ACCOUNT_SID   || '').replace(/['"]/g, '').trim();
  const token = (process.env.TWILIO_AUTH_TOKEN     || '').replace(/['"]/g, '').trim();

  if (!sid || !token) {
    throw new Error('Twilio credentials missing in .env');
  }

  // Reset client if credentials changed
  if (!_client) {
    _client = twilio(sid, token);
  }

  return _client;
};

module.exports = getTwilioClient;