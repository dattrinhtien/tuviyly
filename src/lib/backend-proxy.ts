export const BACKEND_URL = process.env.BACKEND_URL || "http://127.0.0.1:8000";

/**
 * Proxy fetch tới FastAPI nội bộ kèm retry khi Uvicorn đang khởi động song song trên Cloud Run.
 * Chỉ retry khi gặp lỗi kết nối mạng (ECONNREFUSED / fetch failed), không retry các phản hồi HTTP hợp lệ.
 */
export async function fetchBackendWithRetry(
  path: string,
  init: RequestInit,
  maxAttempts = 24,
  delayMs = 250
): Promise<Response> {
  let lastError: unknown;
  const targetUrl = `${BACKEND_URL}${path}`;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fetch(targetUrl, init);
    } catch (err: unknown) {
      lastError = err;
      if (attempt < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Failed to reach backend");
}
