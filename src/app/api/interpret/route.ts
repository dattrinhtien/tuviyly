export const maxDuration = 120;

const BACKEND_URL = process.env.BACKEND_URL || "http://127.0.0.1:8000";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const url = new URL(req.url);
    const wantStream = url.searchParams.get("stream") === "1" || body?.stream === true;

    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const xff = req.headers.get("x-forwarded-for");
    if (xff) {
      headers["X-Forwarded-For"] = xff;
    }

    const endpoint = wantStream
      ? `${BACKEND_URL}/api/interpret/stream`
      : `${BACKEND_URL}/api/interpret`;

    const backendRes = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    if (wantStream && backendRes.ok && backendRes.body) {
      return new Response(backendRes.body, {
        status: backendRes.status,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
        },
      });
    }

    const data = await backendRes.json();
    const retryAfter = backendRes.headers.get("retry-after");
    return Response.json(data, {
      status: backendRes.status,
      headers: retryAfter ? { "Retry-After": retryAfter } : undefined,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to reach backend";
    return Response.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
