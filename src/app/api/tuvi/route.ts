import { fetchBackendWithRetry } from "@/lib/backend-proxy";

export const maxDuration = 120;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const backendRes = await fetchBackendWithRetry("/api/tuvi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await backendRes.json();
    return Response.json(data, { status: backendRes.status });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to reach backend";
    return Response.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
