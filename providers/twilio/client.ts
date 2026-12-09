// providers/twilio/client.ts

import twilio from "twilio";

export const twilioClient = twilio(
  process.env.TWILIO_API_KEY!,
  process.env.TWILIO_API_SECRET!,
  {
    accountSid: process.env.TWILIO_ACCOUNT_SID!,
  }
);