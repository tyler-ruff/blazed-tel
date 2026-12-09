// providers/flowroute/client.ts

export async function flowrouteRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const credentials = Buffer.from(
    `${process.env.FLOWROUTE_ACCESS_KEY}:` +
    `${process.env.FLOWROUTE_SECRET_KEY}`
  ).toString("base64");

  const response = await fetch(
    `https://api.flowroute.com/v2${path}`,
    {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(15000),
    }
  );

  if (!response.ok) {
    throw new Error(
      `Flowroute API error: ${response.status}`
    );
  }

  const body = await response.text();
  return (body ? JSON.parse(body) : undefined) as T;
}