export const maxDuration = 60;

interface ChatHistoryItem {
  role: string;
  content: string;
}

interface AskModuleBody {
  module?: string;
  school?: string;
  context_summary?: string;
  question?: string;
  history?: ChatHistoryItem[];
}

const MODELS_TO_TRY = [
  "gemini-2.5-flash",
  "gemini-2.0-flash",
  "gemini-flash-latest",
];

// Giới hạn hạn mức hỏi AI (giữ an toàn trong gói miễn phí Gemini Free Tier)
const MINUTE_WINDOW_MS = 60_000;
const DAY_WINDOW_MS = 24 * 60 * 60_000;
const MAX_PER_MINUTE_PER_IP = Number(process.env.AI_RATE_LIMIT_PER_MINUTE) || 6;
const MAX_PER_DAY_PER_IP = Number(process.env.AI_RATE_LIMIT_PER_DAY_IP) || 25;
const MAX_GLOBAL_PER_DAY = Number(process.env.AI_DAILY_GLOBAL_LIMIT) || 200;

const ipMinuteBuckets = new Map<string, number[]>();
const ipDayBuckets = new Map<string, number[]>();
let globalDayTimestamps: number[] = [];

function getClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

function checkAiQuota(ip: string): { allowed: boolean; retryAfter: number; reason?: string } {
  const now = Date.now();

  globalDayTimestamps = globalDayTimestamps.filter((t) => now - t < DAY_WINDOW_MS);
  if (globalDayTimestamps.length >= MAX_GLOBAL_PER_DAY) {
    return {
      allowed: false,
      retryAfter: 3600,
      reason: `Hệ thống đã đạt hạn mức hỏi AI miễn phí trong ngày (${MAX_GLOBAL_PER_DAY} lượt/ngày). Vui lòng quay lại vào ngày mai.`,
    };
  }

  const minList = (ipMinuteBuckets.get(ip) ?? []).filter((t) => now - t < MINUTE_WINDOW_MS);
  if (minList.length >= MAX_PER_MINUTE_PER_IP) {
    const retryAfter = Math.max(1, Math.ceil((MINUTE_WINDOW_MS - (now - minList[0])) / 1000));
    ipMinuteBuckets.set(ip, minList);
    return {
      allowed: false,
      retryAfter,
      reason: `Bạn đang hỏi quá nhanh (tối đa ${MAX_PER_MINUTE_PER_IP} câu/phút). Vui lòng chờ ${retryAfter} giây.`,
    };
  }

  const dayList = (ipDayBuckets.get(ip) ?? []).filter((t) => now - t < DAY_WINDOW_MS);
  if (dayList.length >= MAX_PER_DAY_PER_IP) {
    ipDayBuckets.set(ip, dayList);
    return {
      allowed: false,
      retryAfter: 3600,
      reason: `Bạn đã dùng hết hạn mức miễn phí hôm nay (${MAX_PER_DAY_PER_IP} câu/ngày). Vui lòng thử lại vào ngày mai.`,
    };
  }

  minList.push(now);
  dayList.push(now);
  globalDayTimestamps.push(now);
  ipMinuteBuckets.set(ip, minList);
  ipDayBuckets.set(ip, dayList);
  return { allowed: true, retryAfter: 0 };
}

function buildPrompt(body: AskModuleBody, question: string): string {
  const historyLines = (body.history ?? []).slice(-8).map((msg) => {
    const label = msg.role === "user" ? "Người dùng hỏi" : "Chuyên gia AI đáp";
    return `${label}: ${(msg.content || "").slice(0, 800)}`;
  });
  const historyBlock =
    historyLines.length > 0
      ? historyLines.join("\n")
      : "(Chưa có hội thoại trước đó)";

  return `Bạn là chuyên gia Lý học Đông – Tây của Vi An Y Quán (am hiểu Lạc Việt Độn Toán, Mai Hoa Dịch Số/Việt Dịch, Trạch Nhật, Tam Thức, Luận Tuổi & SCLV, Bát Cực Linh Số, Thần Số Học Pythagoras và Chiêm Tinh Học).

BỘ MÔN ĐANG XEM: ${body.module || "Lý học Đông – Tây"}
HỆ PHÁI: ${body.school || "Mặc định"}

DỮ LIỆU KẾT QUẢ HỆ THỐNG ĐÃ TÍNH SẴN:
${(body.context_summary || "").slice(0, 4500)}

LỊCH SỬ HỘI THOẠI GẦN ĐÂY:
${historyBlock}

CÂU HỎI MỚI CỦA NGƯỜI DÙNG:
${question}

YÊU CẦU TRẢ LỜI:
1. Bám sát tuyệt đối dữ liệu kết quả hệ thống đã tính ở trên (không tự bịa quẻ, sao, cung hay con số không có trong dữ liệu).
2. Trả lời bằng tiếng Việt rõ ràng, súc tích, có cấu trúc gạch đầu dòng Markdown và lời khuyên thực tế mang tính xây dựng.
3. Nếu liên quan đến sức khỏe, sinh con hoặc quyết định lớn, nhắc người dùng kết hợp thực tế đời sống và tư vấn chuyên môn khi cần thiết.`;
}

function createSseTextStream(upstream: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder("utf-8");
  const encoder = new TextEncoder();
  let buffer = "";

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line.startsWith("data:")) continue;
            const jsonStr = line.slice(5).trim();
            if (!jsonStr || jsonStr === "[DONE]") continue;
            try {
              const parsed = JSON.parse(jsonStr) as {
                candidates?: Array<{
                  content?: { parts?: Array<{ text?: string }> };
                }>;
              };
              const parts = parsed.candidates?.[0]?.content?.parts ?? [];
              for (const part of parts) {
                if (part.text) {
                  controller.enqueue(encoder.encode(part.text));
                }
              }
            } catch {
              // Ignore partial/non-JSON SSE frames
            }
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      } finally {
        reader.releaseLock();
      }
    },
  });
}

export async function POST(req: Request) {
  try {
    const quota = checkAiQuota(getClientIp(req));
    if (!quota.allowed) {
      return Response.json(
        { success: false, error: quota.reason },
        { status: 429, headers: { "Retry-After": String(quota.retryAfter) } }
      );
    }

    const body = (await req.json()) as AskModuleBody;
    const question = (body.question || "").trim();
    if (!question) {
      return Response.json(
        { success: false, error: "Vui lòng nhập câu hỏi." },
        { status: 400 }
      );
    }
    if (question.length > 600) {
      return Response.json(
        { success: false, error: "Câu hỏi tối đa 600 ký tự." },
        { status: 400 }
      );
    }

    const apiKey =
      process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY_TUVI_Y_HOC;
    if (!apiKey) {
      return Response.json(
        {
          success: false,
          error:
            "Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra Environment Variables trên Vercel.",
        },
        { status: 500 }
      );
    }

    const promptText = buildPrompt(body, question);
    const systemInstruction =
      "Bạn là trợ lý học thuật Lý học Đông - Tây của Vi An Y Quán. Luôn phân tích khách quan, chuẩn xác theo dữ liệu đầu vào, không mê tín cực đoan.";

    let lastError = "Không thể kết nối đến Gemini AI.";

    for (const model of MODELS_TO_TRY) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${apiKey}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] },
          generationConfig: {
            temperature: 0.35,
            maxOutputTokens: 2048,
          },
        }),
      });

      if (res.ok && res.body) {
        const textStream = createSseTextStream(res.body);
        return new Response(textStream, {
          status: 200,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
          },
        });
      }

      const errText = await res.text().catch(() => "");
      lastError = `${model} (HTTP ${res.status})${errText ? `: ${errText.slice(0, 160)}` : ""}`;
    }

    return Response.json(
      { success: false, error: `Lỗi gọi Gemini AI: ${lastError}` },
      { status: 502 }
    );
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Lỗi xử lý yêu cầu AI.";
    return Response.json({ success: false, error: message }, { status: 500 });
  }
}
