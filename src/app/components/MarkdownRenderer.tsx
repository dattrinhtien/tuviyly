'use client';

import React, { useState } from 'react';
import Markdown from 'react-markdown';

interface MarkdownRendererProps {
  content: string | null;
  mode?: 'general' | 'medical';
}

export default function MarkdownRenderer({ content, mode = 'general' }: MarkdownRendererProps) {
  const safeContent = content || '';
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'huge'>('normal');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(safeContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const isMedical = mode === 'medical';
  const primaryColor = isMedical ? '#1b4d3e' : '#8b0000';
  const accentBadge = isMedical ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-amber-100 text-[#8b0000] border-[#c5a059]/40';

  const fontSizes = {
    normal: {
      body: 'text-[15px] sm:text-[16px] leading-relaxed',
      h1: 'text-xl sm:text-2xl',
      h2: 'text-lg sm:text-xl',
      h3: 'text-base sm:text-lg',
    },
    large: {
      body: 'text-[17px] sm:text-[18px] leading-relaxed',
      h1: 'text-2xl sm:text-3xl',
      h2: 'text-xl sm:text-2xl',
      h3: 'text-lg sm:text-xl',
    },
    huge: {
      body: 'text-[19px] sm:text-[20px] leading-relaxed',
      h1: 'text-3xl sm:text-4xl',
      h2: 'text-2xl sm:text-3xl',
      h3: 'text-xl sm:text-2xl',
    },
  }[fontSize];

  return (
    <div className="w-full">
      {/* Thanh công cụ tiện ích */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 mb-4 bg-[#fcf8f0] border border-[#c5a059]/30 rounded-lg text-xs print:hidden">
        <div className="flex items-center gap-1.5 font-medium text-gray-700">
          <span className="text-sm">{isMedical ? '🌿' : '📜'}</span>
          <span>Chế độ đọc:</span>
          <div className="inline-flex rounded-md shadow-xs bg-white border border-gray-200 p-0.5 ml-1">
            <button
              type="button"
              onClick={() => setFontSize('normal')}
              className={`px-2 py-0.5 rounded text-xs transition-colors ${fontSize === 'normal' ? 'bg-[#8b0000] text-white font-bold' : 'text-gray-600 hover:text-black'}`}
              title="Cỡ chữ tiêu chuẩn"
            >
              A
            </button>
            <button
              type="button"
              onClick={() => setFontSize('large')}
              className={`px-2 py-0.5 rounded text-xs transition-colors ${fontSize === 'large' ? 'bg-[#8b0000] text-white font-bold' : 'text-gray-600 hover:text-black'}`}
              title="Cỡ chữ vừa"
            >
              A+
            </button>
            <button
              type="button"
              onClick={() => setFontSize('huge')}
              className={`px-2 py-0.5 rounded text-xs transition-colors ${fontSize === 'huge' ? 'bg-[#8b0000] text-white font-bold' : 'text-gray-600 hover:text-black'}`}
              title="Cỡ chữ lớn"
            >
              A++
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-md font-medium transition-all ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {copied ? '✓ Đã sao chép' : '📋 Sao chép'}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 transition-colors"
          >
            🖨️ In / Lưu PDF
          </button>
        </div>
      </div>

      {/* Vùng nội dung Render Markdown */}
      <div className={`font-serif text-[#2c2c2c] ${fontSizes.body} space-y-4 print:text-black`}>
        <Markdown
          components={{
            h1: ({ children }) => (
              <div className="mt-8 mb-4 pt-4 border-t-2 border-[#8b0000]/30 first:mt-0 first:border-0 first:pt-0">
                <h1 className={`${fontSizes.h1} font-bold font-serif uppercase tracking-wide text-[#8b0000] flex items-center gap-2 pb-2 border-b border-[#c5a059]/40`}>
                  <span className="text-amber-600">❖</span>
                  <span>{children}</span>
                </h1>
              </div>
            ),
            h2: ({ children }) => (
              <div className="mt-6 mb-3 pt-3">
                <h2 className={`${fontSizes.h2} font-bold font-serif text-[#8b0000] bg-gradient-to-r from-[#f7efe1] to-transparent px-3 py-2 rounded-l-md border-l-4 border-[#8b0000] flex items-center gap-2 shadow-xs`}>
                  <span className="text-amber-700">✦</span>
                  <span>{children}</span>
                </h2>
              </div>
            ),
            h3: ({ children }) => (
              <h3 className={`${fontSizes.h3} font-bold text-[#7a1c1c] mt-4 mb-2 flex items-center gap-1.5`}>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#c5a059]"></span>
                <span>{children}</span>
              </h3>
            ),
            h4: ({ children }) => (
              <h4 className="font-bold text-gray-800 mt-3 mb-1 text-sm sm:text-base">
                {children}
              </h4>
            ),
            p: ({ children }) => (
              <p className="my-2.5 text-justify leading-relaxed text-[#2c2c2c]">
                {children}
              </p>
            ),
            strong: ({ children }) => (
              <strong className="font-bold text-[#8b0000] bg-amber-50/60 px-0.5 rounded">
                {children}
              </strong>
            ),
            em: ({ children }) => (
              <em className="italic text-gray-700">
                {children}
              </em>
            ),
            ul: ({ children }) => (
              <ul className="my-3 space-y-1.5 pl-2 sm:pl-4">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="my-3 space-y-1.5 pl-4 sm:pl-6 list-decimal marker:font-bold marker:text-[#8b0000]">
                {children}
              </ol>
            ),
            li: ({ children }) => (
              <li className="flex items-start gap-2 my-1">
                <span className="text-[#c5a059] font-bold mt-1 text-xs select-none">◆</span>
                <span className="flex-1 leading-relaxed">{children}</span>
              </li>
            ),
            blockquote: ({ children }) => (
              <blockquote className="my-4 p-4 bg-[#fdf9f0] border-l-4 border-[#c5a059] rounded-r-lg shadow-xs italic text-gray-800">
                <div className="font-serif">{children}</div>
              </blockquote>
            ),
            hr: () => (
              <hr className="my-6 border-0 h-px bg-gradient-to-r from-transparent via-[#c5a059]/60 to-transparent" />
            ),
            table: ({ children }) => (
              <div className="my-4 overflow-x-auto rounded-lg border border-[#c5a059]/30 shadow-xs">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  {children}
                </table>
              </div>
            ),
            thead: ({ children }) => (
              <thead className="bg-[#8b0000] text-white uppercase text-xs">
                {children}
              </thead>
            ),
            tbody: ({ children }) => (
              <tbody className="divide-y divide-gray-200 bg-white">
                {children}
              </tbody>
            ),
            tr: ({ children }) => (
              <tr className="hover:bg-amber-50/30 transition-colors">
                {children}
              </tr>
            ),
            th: ({ children }) => (
              <th className="px-3 py-2 font-bold border border-[#8b0000]/20">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="px-3 py-2 text-gray-800 border border-gray-100">
                {children}
              </td>
            ),
          }}
        >
          {safeContent}
        </Markdown>
      </div>
    </div>
  );
}
