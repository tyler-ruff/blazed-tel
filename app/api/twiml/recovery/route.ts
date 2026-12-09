import { NextRequest } from "next/server";
import twilio from "twilio";

const { VoiceResponse } = twilio.twiml;

function buildTwiml() {
  const response = new VoiceResponse();
  response.say({ voice: "Polly.Joanna" }, "Thanks for calling Blazed Labs. Please listen closely to the following options.");
  response.say({ voice: "Polly.Joanna" }, "Press 1 for Sales Department. ");
  response.say({ voice: "Polly.Joanna" }, "Press 2 for Software Development Department, as well as the Support Help Desk. ");
  response.say({ voice: "Polly.Joanna" }, "Press 3 for Software Publishing Department. ");
  const userResponse = response.gather({
    input: ["dtmf"],
    timeout: 5,
    numDigits: 1,
  });

  switch(userResponse.toString()) {
    case "1":
      response.say({ voice: "Polly.Joanna" }, "You selected Sales Department.");
      break;
    case "2":
      response.say({ voice: "Polly.Joanna" }, "You selected Software Development Department, as well as the Support Help Desk.");
      break;
    case "3":
      response.say({ voice: "Polly.Joanna" }, "You selected Software Publishing Department.");
      break;
    default:
      response.say({ voice: "Polly.Joanna" }, "Invalid selection.");
      break;
  }

  //response.dial("+15555550123");
  return response.toString();
}

// Example to test the GET endpoint
export async function GET(req: NextRequest) {
  // Twilio sends application/x-www-form-urlencoded
  const body = await req.text();
  const params = Object.fromEntries(new URLSearchParams(body));

  // Validate the request actually came from Twilio
  const signature = req.headers.get("x-twilio-signature") ?? "";
  const url = `${process.env.PUBLIC_BASE_URL}/api/ivr/recovery`;
  const valid = twilio.validateRequest(
    process.env.TWILIO_AUTH_TOKEN!,
    signature,
    url,
    params
  );

  return new Response(buildTwiml(), {
    headers: { "Content-Type": "text/xml" },
  });
}

export async function POST(req: NextRequest) {
  // Twilio sends application/x-www-form-urlencoded
  const body = await req.text();
  const params = Object.fromEntries(new URLSearchParams(body));

  // Validate the request actually came from Twilio
  const signature = req.headers.get("x-twilio-signature") ?? "";
  const url = `${process.env.PUBLIC_BASE_URL}/api/ivr/recovery`;
  const valid = twilio.validateRequest(
    process.env.TWILIO_AUTH_TOKEN!,
    signature,
    url,
    params
  );
  if (!valid) return new Response("Forbidden", { status: 403 });

  return new Response(buildTwiml(), {
    headers: { "Content-Type": "text/xml" },
  });
}

// Twilio defaults to POST, but if you configure GET:
//export const GET = POST;