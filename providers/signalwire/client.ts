// providers/signalwire/numbers.ts

export async function purchaseSignalWireNumber(
  phoneNumber: string
) {
  const credentials = Buffer.from(
    `${process.env.SIGNALWIRE_PROJECT_ID}:` +
    `${process.env.SIGNALWIRE_API_TOKEN}`
  ).toString("base64");

  const response = await fetch(
    `https://${process.env.SIGNALWIRE_SPACE}` +
      `.signalwire.com/api/relay/rest/phone_numbers`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        number: phoneNumber,
      }),
      signal: AbortSignal.timeout(15000),
    }
  );

  if (!response.ok) {
    throw new Error(
      `SignalWire API error: ${response.status}`
    );
  }

  return response.json();
}