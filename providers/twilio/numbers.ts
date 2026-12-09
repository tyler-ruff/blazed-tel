import { twilioClient } from "./client";

/**
 * Search for available Twilio numbers by area code.
 * @param areaCode The area code to search for.
 * @returns A list of available Twilio numbers.
 */
export async function searchTwilioNumbers(
  areaCode: number
) {
  return twilioClient
    .availablePhoneNumbers("US")
    .local.list({
      areaCode,
      voiceEnabled: true,
      smsEnabled: true,
      limit: 20,
    });
}

/**
 * Purchase and configure a number:
 * @param phoneNumber 
 * @returns 
 */
export async function purchaseTwilioNumber(
  phoneNumber: string
) {
  return twilioClient.incomingPhoneNumbers.create({
    phoneNumber,
    voiceUrl:
      "https://hooks.blazed.tel/twilio/voice",
    voiceMethod: "POST",
    smsUrl:
      "https://hooks.blazed.tel/twilio/sms",
    smsMethod: "POST",
  });
}