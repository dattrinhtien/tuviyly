"use client";

import { useState, type FormEvent } from "react";
import { Bot, Send, Sparkles, Trash2 } from "lucide-react";
import Markdown from "react-markdown";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ModuleAiChatPanelProps {
  moduleName: string;
  schoolLabel?: string;
  contextSummary: string;
  suggestedQuestions: readonly string[];
}

export function ModuleAiChatPanel({
  moduleName,
  schoolLabel,
  contextSummary,
  suggestedQuestions,
}: ModuleAiChatPanelProps) {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    const userMsg: ChatMsg = { id: `u-${Date.now()}`, role: "user", content: question };
    const assistantId = `a-${Date.now() + 1}`;
    const assistantMsg: ChatMsg = { id: assistantId, role: "assistant", content: "" };
    const history = messages.map(({ role, content }) => ({ role, content }));

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/ask-module", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          module: moduleName,
          school: schoolLabel ?? "Mặc định",
          context_summary: contextSummary,
          question,
          history,
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      if (!response.ok || contentType.includes("application/json")) {
        const errData = (await response.json()) as { error?: string };
        throw new Error(errData.error || `Lỗi kết nối AI (HTTP ${response.status}).`);
      }
      if (!response.body) {
        throw new Error("Trình duyệt không hỗ trợ đọc stream phản hồi AI.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let accumulated = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: accumulated } : m))
        );
      }
      accumulated += decoder.decode();
      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, content: accumulated } : m))
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Không thể kết nối AI.";
      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, content: `> ⚠️ ${msg}` } : m))
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <Card className="border-primary/25 print:hidden">
      <CardHeader className="border-b border-border bg-[#eaf2ea]/75 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base font-serif text-[#1b4328]">
            <Bot className="h-4 w-4 text-primary" />
            Hỏi Đáp Chuyên Sâu AI · {moduleName}
          </CardTitle>
          {messages.length > 0 && !loading && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setMessages([])}
              className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-rose-700"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Xóa hội thoại
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-4">
        {messages.length === 0 ? (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
              AI tự động đọc toàn bộ kết quả vừa tính bên trên để giải đáp cụ thể theo tình huống thực tế của bạn:
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendQuestion(q)}
                  className="flex items-start gap-2 rounded-lg border border-border bg-[#eaf2ea]/60 p-2.5 text-left text-xs text-foreground transition-colors hover:border-primary/50 hover:bg-[#dcebd9]/60"
                >
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>{q}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[92%] rounded-xl px-3.5 py-2.5 text-xs sm:max-w-[85%] sm:text-sm ${
                    msg.role === "user"
                      ? "bg-primary text-white shadow-xs"
                      : "border border-border bg-[#eaf2ea]/60 text-foreground"
                  }`}
                >
                  {msg.role === "user" ? (
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  ) : msg.content ? (
                    <div className="prose prose-sm max-w-none leading-relaxed text-foreground">
                      <Markdown>{msg.content}</Markdown>
                    </div>
                  ) : (
                    <span className="italic text-muted-foreground">
                      ⏳ Chuyên gia AI đang phân tích kết quả...
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-2 border-t border-border pt-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={600}
            disabled={loading}
            placeholder={`Đặt câu hỏi về kết quả ${moduleName}...`}
            className="flex-1 rounded-lg border border-border bg-white px-3 py-2 text-xs outline-none focus:border-primary sm:text-sm"
          />
          <Button type="submit" disabled={loading || !input.trim()} className="gap-1.5 shrink-0">
            <Send className="h-3.5 w-3.5" />
            {loading ? "Đang đáp..." : "Gửi hỏi"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
