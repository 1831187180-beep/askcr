import { useState } from 'react';
import { Bookmark, Check } from 'lucide-react';
import { CastingResult, JournalRecord } from '../types/divination';
import { saveJournalRecord } from '../lib/storage';

interface ReturnToSelfProps {
  result: CastingResult;
  selfThought: string;
  onSavedToJournal: (record: JournalRecord) => void;
  onNavigateHome: () => void;
  onNavigateJournal: () => void;
}

export function ReturnToSelf({
  result,
  selfThought,
  onSavedToJournal,
  onNavigateHome,
  onNavigateJournal,
}: ReturnToSelfProps) {
  const [afterAiReflection, setAfterAiReflection] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    const newRecord: JournalRecord = {
      id: result.id,
      createdAt: result.timestamp,
      question: result.question,
      castingResult: {
        ...result,
        selfReflection: selfThought,
        aiReflection: afterAiReflection,
      },
      selfReflection: selfThought,
      aiReflection: afterAiReflection,
    };

    saveJournalRecord(newRecord);
    onSavedToJournal(newRecord);
    setIsSaved(true);
  };

  return (
    <section
      id="return-to-self-section"
      className="w-full max-w-3xl mx-auto space-y-8 pt-12 pb-12 border-t border-[#D8D4CB]/50 dark:border-[#33322E]/70"
    >
      {/* Header */}
      <div className="space-y-3">
        <h2 className="font-serif-sc text-2xl sm:text-3xl text-[#1C1C1A] dark:text-[#EBE8E0] font-normal tracking-[0.15em]">
          回到自己
        </h2>
        <p className="font-serif-sc text-xs sm:text-sm text-[#85837C] dark:text-[#9E9C94] leading-relaxed tracking-wider">
          AI 提供参考视角。最后如何理解、怎样迈出下一步，始终由你决定。
        </p>
      </div>

      {/* Final Reflection */}
      <div className="space-y-2.5">
        <label
          htmlFor="input-after-ai-thought"
          className="block text-xs font-serif-sc text-[#85837C] dark:text-[#9E9C94] tracking-wider"
        >
          对话后的想法与决定（可选）
        </label>
        <textarea
          id="input-after-ai-thought"
          rows={4}
          value={afterAiReflection}
          onChange={(e) => setAfterAiReflection(e.target.value)}
          placeholder="例如：它提醒了节奏的盲点，但我仍决定下周主动推进……"
          className="w-full bg-[#EBE7DD]/25 dark:bg-[#1E1E1A]/50 border border-[#D8D4CB]/80 dark:border-[#33322E] focus:border-[#1C1C1A] dark:focus:border-[#EBE8E0] focus:bg-[#F5F2EA] dark:focus:bg-[#191916] text-sm sm:text-base font-serif-sc text-[#1C1C1A] dark:text-[#EBE8E0] placeholder:text-[#A8A59D]/70 dark:placeholder:text-[#6B6963] p-5 sm:p-6 leading-loose focus:outline-none transition-colors resize-y"
        />
      </div>

      {/* Save Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#85837C] dark:text-[#9E9C94] font-serif-sc">
          保存后仅留存于当前设备的本地卦历中
        </p>

        <div className="flex items-center gap-4 shrink-0">
          {isSaved ? (
            <>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#9A3F35] dark:text-[#D45B4F] font-serif-sc">
                <Check className="w-4 h-4" />
                已存入卦历
              </span>
              <button
                type="button"
                onClick={onNavigateJournal}
                className="px-5 py-2.5 bg-[#1C1C1A] hover:bg-[#9A3F35] text-[#F5F2EA] dark:bg-[#EBE8E0] dark:text-[#141412] dark:hover:bg-[#D45B4F] dark:hover:text-[#F5F2EA] font-serif-sc text-xs tracking-widest transition-colors cursor-pointer whitespace-nowrap"
              >
                查看卦历
              </button>
            </>
          ) : (
            <button
              type="button"
              id="btn-save-journal"
              onClick={handleSave}
              className="px-7 py-2.5 bg-[#1C1C1A] hover:bg-[#9A3F35] text-[#F5F2EA] dark:bg-[#EBE8E0] dark:text-[#141412] dark:hover:bg-[#D45B4F] dark:hover:text-[#F5F2EA] font-serif-sc text-sm tracking-[0.18em] transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Bookmark className="w-4 h-4" />
              <span>保存本次记录</span>
            </button>
          )}
        </div>
      </div>

      {/* New Cast Link */}
      <div className="pt-10 text-center">
        <button
          type="button"
          onClick={onNavigateHome}
          className="text-xs font-serif-sc text-[#85837C] dark:text-[#9E9C94] hover:text-[#9A3F35] dark:hover:text-[#D45B4F] tracking-[0.2em] border-b border-transparent hover:border-[#9A3F35] dark:hover:border-[#D45B4F] pb-1 transition-colors cursor-pointer"
        >
          再问一事
        </button>
      </div>
    </section>
  );
}
