'use client';

import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { ChatMessage } from '../../types/tuvi';
import MarkdownRenderer from './MarkdownRenderer';

const SUGGESTED_QUESTIONS = [
  'Năm nay công việc, sự nghiệp và tài lộc của tôi có gì nổi bật?',
  'Đại hạn hiện tại của tôi đang ở cung nào, cần nắm bắt cơ hội và tránh rủi ro gì?',
  'Tình duyên, hôn nhân và gia đạo trên lá số này có điểm gì cần lưu ý?',
  'Thể chất, tạng phủ theo Y lý Đông y và cách dưỡng sinh phù hợp với lá số này?',
];

interface ChartChatPanelProps {
  messages: ChatMessage[];
  loading: boolean;
  chartLabel: string;
  onSend: (question: string) => void;
  onClear: () => void;
}

export default function ChartChatPanel({
  messages,
  loading,
  chartLabel,
  onSend,
  onClear,
}: ChartChatPanelProps) {
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, loading]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    setInput('');
    onSend(trimmed);
  };

  return (
    <div className="flex flex-col space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2 text-xs text-gray-600">
        <span>
          Đang hỏi đáp dựa trên: <strong className="text-[#8b0000]">{chartLabel}</strong>
        </span>
        {messages.length > 0 && !loading && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-gray-500 hover:text-red-700 underline"
          >
            Xóa cuộc trò chuyện
          </button>
        )}
      </div>

      {messages.length === 0 ? (
        <div className="py-4 space-y-4">
          <p className="text-sm text-gray-600 font-serif text-center">
            Hãy đặt bất kỳ câu hỏi cụ thể nào về lá số hiện tại (công danh, tài chính, gia đạo, đại hạn, tiểu hạn, sức khỏe Y lý...).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SUGGESTED_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                type="button"
                disabled={loading}
                onClick={() => onSend(q)}
                className="text-left p-3 rounded-lg border border-[#c5a059]/40 bg-[#fdfaf3] hover:bg-amber-50 hover:border-[#8b0000]/40 text-xs text-gray-800 transition-colors"
              >
                💬 {q}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4 max-h-[540px] overflow-y-auto pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[92%] sm:max-w-[85%] rounded-xl px-4 py-3 text-sm ${
                  msg.role === 'user'
                    ? 'bg-[#8b0000] text-white shadow-sm'
                    : 'bg-[#fdfaf3] border border-[#c5a059]/40 text-gray-800'
                }`}
              >
                {msg.role === 'user' ? (
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                ) : msg.content ? (
                  <MarkdownRenderer content={msg.content} mode="general" />
                ) : (
                  <span className="text-xs italic text-gray-500">⏳ Đại sư AI đang suy luận từ lá số...</span>
                )}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-2 pt-2 border-t border-gray-100 print:hidden">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          disabled={loading}
          placeholder="Nhập câu hỏi về lá số của bạn (tối đa 500 ký tự)..."
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#8b0000] disabled:bg-gray-50"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-5 py-2.5 rounded-lg bg-[#8b0000] text-white font-bold text-sm hover:bg-black transition-colors disabled:bg-gray-300 shrink-0"
        >
          {loading ? 'Đang trả lời...' : 'Gửi hỏi'}
        </button>
      </form>
    </div>
  );
}
