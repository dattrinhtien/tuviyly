'use client';

import type { ChatMessage, InterpretMode, PanelTab } from '../../types/tuvi';
import ChartChatPanel from './ChartChatPanel';
import MarkdownRenderer from './MarkdownRenderer';

interface InterpretationTabsProps {
  activeTab: PanelTab;
  interpretations: { general: string | null; medical: string | null };
  aiLoading: { general: boolean; medical: boolean };
  chatMessages: ChatMessage[];
  chatLoading: boolean;
  chartLabel: string;
  onTabChange: (tab: PanelTab) => void;
  onInterpret: (mode: InterpretMode) => void;
  onSendChat: (question: string) => void;
  onClearChat: () => void;
}

export default function InterpretationTabs({
  activeTab,
  interpretations,
  aiLoading,
  chatMessages,
  chatLoading,
  chartLabel,
  onTabChange,
  onInterpret,
  onSendChat,
  onClearChat,
}: InterpretationTabsProps) {
  const isGeneral = activeTab === 'general';
  const isMedical = activeTab === 'medical';
  const isChat = activeTab === 'chat';
  const content = isGeneral ? interpretations.general : interpretations.medical;
  const isLoading = isGeneral ? aiLoading.general : aiLoading.medical;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg border border-[#c5a059]/30 overflow-hidden">
      <div className="flex border-b border-gray-200 bg-[#fdfaf3] print:hidden">
        <button
          type="button"
          onClick={() => onTabChange('general')}
          className={`flex-1 py-3 px-2 sm:px-4 text-center font-serif font-bold text-xs sm:text-sm md:text-base transition-all flex items-center justify-center gap-1.5 border-b-2 ${
            isGeneral
              ? 'border-[#8b0000] text-[#8b0000] bg-white shadow-sm'
              : 'border-transparent text-gray-600 hover:text-[#8b0000] hover:bg-white/50'
          }`}
        >
          <span>📜</span>
          <span>Tổng Quan &amp; Vận Mệnh</span>
          {interpretations.general && <span className="w-2 h-2 rounded-full bg-emerald-500 ml-0.5" />}
        </button>

        <button
          type="button"
          onClick={() => onTabChange('medical')}
          className={`flex-1 py-3 px-2 sm:px-4 text-center font-serif font-bold text-xs sm:text-sm md:text-base transition-all flex items-center justify-center gap-1.5 border-b-2 ${
            isMedical
              ? 'border-[#8b0000] text-[#8b0000] bg-white shadow-sm'
              : 'border-transparent text-gray-600 hover:text-[#8b0000] hover:bg-white/50'
          }`}
        >
          <span>🌿</span>
          <span>Y Lý &amp; Sức Khỏe</span>
          {interpretations.medical && <span className="w-2 h-2 rounded-full bg-emerald-500 ml-0.5" />}
        </button>

        <button
          type="button"
          onClick={() => onTabChange('chat')}
          className={`flex-1 py-3 px-2 sm:px-4 text-center font-serif font-bold text-xs sm:text-sm md:text-base transition-all flex items-center justify-center gap-1.5 border-b-2 ${
            isChat
              ? 'border-[#8b0000] text-[#8b0000] bg-white shadow-sm'
              : 'border-transparent text-gray-600 hover:text-[#8b0000] hover:bg-white/50'
          }`}
        >
          <span>💬</span>
          <span>Hỏi Đáp AI</span>
          {chatMessages.length > 0 && <span className="w-2 h-2 rounded-full bg-amber-500 ml-0.5" />}
        </button>
      </div>

      <div className="p-6 md:p-8 min-h-[300px]">
        {isChat ? (
          <ChartChatPanel
            messages={chatMessages}
            loading={chatLoading}
            chartLabel={chartLabel}
            onSend={onSendChat}
            onClear={onClearChat}
          />
        ) : !content && !isLoading ? (
          <div className="flex flex-col items-center py-10 text-center space-y-4">
            <p className="text-gray-600 max-w-xl font-serif text-base leading-relaxed">
              {isGeneral
                ? 'Phân tích sâu sắc về Bản mệnh, Tính cách bẩm sinh, Công danh sự nghiệp, Tài chính, Hôn nhân gia đạo và Vận hạn 3 năm tới qua lăng kính Tử Vi kinh điển.'
                : 'Khảo cứu căn cơ thể chất, cân bằng ngũ hành lục phủ ngũ tạng (Can, Tâm, Tỳ, Phế, Thận), các bộ sát tinh gây bệnh tật, tai nạn tại cung Mệnh, Thân, Tật Ách và phương thức dưỡng sinh Đông Y.'}
            </p>
            <button
              type="button"
              onClick={() => onInterpret(isGeneral ? 'general' : 'medical')}
              className={`${
                isGeneral ? 'bg-[#8b0000] hover:bg-black' : 'bg-emerald-800 hover:bg-emerald-950'
              } text-white px-8 py-3.5 rounded-full font-bold text-base shadow-md transition-all transform hover:scale-105 uppercase tracking-wider flex items-center gap-2`}
            >
              <span>{isGeneral ? '✨' : '🌿'}</span>
              <span>
                {isGeneral ? 'Bắt Đầu Luận Giải Tổng Quan' : 'Bắt Đầu Luận Giải Y Lý & Dưỡng Sinh'}
              </span>
            </button>
          </div>
        ) : !content && isLoading ? (
          <div className="flex flex-col items-center py-16 text-gray-500 italic">
            <div
              className={`w-12 h-12 border-4 ${
                isGeneral ? 'border-[#8b0000]' : 'border-emerald-800'
              } border-t-transparent rounded-full animate-spin mb-4`}
            />
            <p className="text-lg font-serif">
              {isGeneral
                ? 'Đại sư AI đang chiêm nghiệm tinh tú và vận khí...'
                : 'Chuyên gia Y Lý AI đang chẩn đoán thể chất và tạng phủ...'}
            </p>
            <p className="text-xs text-gray-400 mt-1">Nội dung sẽ hiển thị trực tiếp ngay khi AI phân tích...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3 print:hidden">
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 ${
                  isLoading
                    ? 'text-amber-800 bg-amber-50'
                    : isGeneral
                      ? 'text-emerald-700 bg-emerald-50'
                      : 'text-emerald-800 bg-emerald-50'
                }`}
              >
                {isLoading ? '⏳ Đang luận giải trực tiếp...' : isGeneral ? '✓ Đã hoàn tất luận giải tổng quan' : '✓ Đã hoàn tất luận giải y lý & sức khỏe'}
              </span>
              {!isLoading && (
                <button
                  type="button"
                  onClick={() => onInterpret(isGeneral ? 'general' : 'medical')}
                  className={`text-xs ${isGeneral ? 'text-[#8b0000]' : 'text-emerald-800'} hover:underline flex items-center gap-1`}
                >
                  🔄 Luận giải lại
                </button>
              )}
            </div>
            <div className="mt-4">
              <MarkdownRenderer content={content || ''} mode={isGeneral ? 'general' : 'medical'} />
            </div>
            {!isGeneral && (
              <div className="mt-8 pt-4 border-t border-gray-100 text-[11px] text-gray-500 italic text-center">
                ⚠️ Lưu ý: Kết quả phân tích mang tính chất tham khảo học thuật Đông y và dịch lý truyền thống, không thay thế chẩn đoán hoặc chỉ định điều trị y khoa chuyên nghiệp.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
