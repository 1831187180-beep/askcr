import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Trash2, ArrowRight, ArrowLeft, Download } from 'lucide-react';
import { JournalRecord } from '../types/divination';
import { HexagramSymbol } from './HexagramSymbol';

interface JournalHistoryProps {
  records: JournalRecord[];
  onSelectRecord: (record: JournalRecord) => void;
  onDeleteRecord: (id: string) => void;
  onBackToMain: () => void;
  onStartNewCast: () => void;
}

export function JournalHistory({
  records,
  onSelectRecord,
  onDeleteRecord,
  onBackToMain,
  onStartNewCast,
}: JournalHistoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = records.filter((r) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      r.question.toLowerCase().includes(term) ||
      r.castingResult.originalHexagram.chineseName.toLowerCase().includes(term) ||
      r.castingResult.changedHexagram.chineseName.toLowerCase().includes(term) ||
      (r.selfReflection && r.selfReflection.toLowerCase().includes(term))
    );
  });

  const exportAllAsJSON = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(records, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `问一事_卦历备份_${new Date().toISOString().split('T')[0]}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <motion.div
      id="journal-history-view"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[#D8D4CB]/50 dark:border-[#33322E]/70 pb-5">
        <button
          type="button"
          onClick={onBackToMain}
          className="flex items-center gap-1.5 text-xs font-serif-sc text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0] transition-colors tracking-wider cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回</span>
        </button>

        <div className="flex items-center gap-5">
          {records.length > 0 && (
            <button
              type="button"
              onClick={exportAllAsJSON}
              className="flex items-center gap-1.5 text-xs font-serif-sc text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0] transition-colors tracking-wider cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>导出备份</span>
            </button>
          )}

          <button
            type="button"
            onClick={onStartNewCast}
            className="px-4 py-1.5 bg-[#1C1C1A] hover:bg-[#9A3F35] text-[#F5F2EA] dark:bg-[#EBE8E0] dark:text-[#141412] dark:hover:bg-[#D45B4F] dark:hover:text-[#F5F2EA] font-serif-sc text-xs tracking-widest transition-colors cursor-pointer"
          >
            新卦
          </button>
        </div>
      </div>

      {/* Title & Search */}
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="font-serif-sc text-3xl sm:text-4xl text-[#1C1C1A] dark:text-[#EBE8E0] font-normal tracking-[0.15em]">
            卦历
          </h1>
          <p className="font-serif-sc text-xs sm:text-sm text-[#85837C] dark:text-[#9E9C94] tracking-wider">
            每一次提问、卦象与当时写下的真实心绪。
          </p>
        </div>

        {records.length > 1 && (
          <div className="relative">
            <Search className="w-4 h-4 text-[#A8A59D] dark:text-[#6B6963] absolute left-0 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索问题、卦名或记录…"
              className="w-full pl-7 pr-4 py-2.5 bg-transparent border-b border-[#D8D4CB] dark:border-[#33322E] focus:border-[#1C1C1A] dark:focus:border-[#EBE8E0] text-sm font-serif-sc text-[#1C1C1A] dark:text-[#EBE8E0] placeholder:text-[#A8A59D] dark:placeholder:text-[#6B6963] focus:outline-none transition-colors"
            />
          </div>
        )}
      </div>

      {/* List / Empty State */}
      {records.length === 0 ? (
        <div className="py-24 text-center space-y-6 border-y border-[#D8D4CB]/50 dark:border-[#33322E]/70">
          <p className="font-serif-sc text-sm text-[#85837C] dark:text-[#9E9C94] tracking-widest">
            尚无记录。静下心来，起你的第一卦。
          </p>
          <button
            type="button"
            onClick={onStartNewCast}
            className="px-8 py-2.5 bg-[#1C1C1A] hover:bg-[#9A3F35] text-[#F5F2EA] dark:bg-[#EBE8E0] dark:text-[#141412] dark:hover:bg-[#D45B4F] dark:hover:text-[#F5F2EA] font-serif-sc text-xs tracking-[0.2em] transition-colors cursor-pointer"
          >
            起卦
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-16 text-center text-xs text-[#85837C] dark:text-[#9E9C94] font-serif-sc tracking-wider">
          未找到与「{searchTerm}」相关的记录
        </div>
      ) : (
        <div className="divide-y divide-[#D8D4CB]/50 dark:divide-[#33322E]/70 border-y border-[#D8D4CB]/50 dark:border-[#33322E]/70">
          {filtered.map((record) => {
            const dateStr = new Date(record.createdAt).toLocaleDateString('zh-CN', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
            });
            const { originalHexagram, changedHexagram, changingLines } = record.castingResult;
            const hasChange = changingLines.length > 0;
            const isConfirming = confirmDeleteId === record.id;

            return (
              <div
                key={record.id}
                className="group py-7 sm:py-8 space-y-5"
              >
                {/* Meta & Delete */}
                <div className="flex items-center justify-between text-xs text-[#85837C] dark:text-[#9E9C94] font-serif-sc">
                  <div className="flex items-center gap-2.5 tabular-nums">
                    <span>{dateStr}</span>
                    <span className="text-[#A8A59D] dark:text-[#6B6963]">·</span>
                    <span>
                      第 {originalHexagram.id} 卦 {originalHexagram.chineseName}
                    </span>
                  </div>

                  {isConfirming ? (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteRecord(record.id);
                          setConfirmDeleteId(null);
                        }}
                        className="text-xs text-[#9A3F35] dark:text-[#D45B4F] hover:underline cursor-pointer"
                      >
                        确认删除
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="text-xs text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0] cursor-pointer"
                      >
                        取消
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(record.id)}
                      className="text-[#A8A59D] dark:text-[#6B6963] hover:text-[#9A3F35] dark:hover:text-[#D45B4F] p-1 transition-colors opacity-70 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                      title="删除记录"
                      aria-label="删除记录"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div className="space-y-3 flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={() => onSelectRecord(record)}
                      className="text-left font-serif-sc text-base sm:text-lg text-[#1C1C1A] dark:text-[#EBE8E0] hover:text-[#9A3F35] dark:hover:text-[#D45B4F] transition-colors leading-relaxed cursor-pointer"
                    >
                      「{record.question}」
                    </button>

                    {record.selfReflection && (
                      <p className="text-xs sm:text-sm text-[#85837C] dark:text-[#9E9C94] font-serif-sc line-clamp-2 leading-relaxed">
                        {record.selfReflection}
                      </p>
                    )}

                    {record.aiReflection && (
                      <p className="text-xs text-[#A8A59D] dark:text-[#6B6963] font-serif-sc line-clamp-1 leading-relaxed">
                        后记：{record.aiReflection}
                      </p>
                    )}
                  </div>

                  {/* Hexagram Miniature */}
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-center">
                      <HexagramSymbol
                        lines={record.castingResult.lines}
                        size="compact"
                        highlightChanging={true}
                      />
                      <span className="text-[11px] font-serif-sc text-[#85837C] dark:text-[#9E9C94] block mt-1.5">
                        {originalHexagram.chineseName}
                      </span>
                    </div>

                    {hasChange && (
                      <>
                        <ArrowRight className="w-3 h-3 text-[#9A3F35] dark:text-[#D45B4F]" />
                        <div className="text-center">
                          <HexagramSymbol
                            lines={record.castingResult.changedLines}
                            size="compact"
                            highlightChanging={false}
                          />
                          <span className="text-[11px] font-serif-sc text-[#85837C] dark:text-[#9E9C94] block mt-1.5">
                            {changedHexagram.chineseName}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectRecord(record)}
                    className="inline-flex items-center gap-1.5 text-xs font-serif-sc text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0] transition-colors tracking-wider cursor-pointer"
                  >
                    <span>展开详览</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
