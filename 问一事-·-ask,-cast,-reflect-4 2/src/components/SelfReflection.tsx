import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

interface SelfReflectionProps {
  initialText?: string;
  onSaveReflection: (text: string) => void;
}

export function SelfReflection({ initialText = '', onSaveReflection }: SelfReflectionProps) {
  const [reflection, setReflection] = useState(initialText);
  const [savedBadge, setSavedBadge] = useState(false);

  useEffect(() => {
    setReflection(initialText);
  }, [initialText]);

  const handleChange = (val: string) => {
    setReflection(val);
    onSaveReflection(val);
    setSavedBadge(true);
    const timer = setTimeout(() => setSavedBadge(false), 1800);
    return () => clearTimeout(timer);
  };

  return (
    <section
      id="self-reflection-section"
      className="w-full max-w-3xl mx-auto space-y-6 pt-4"
    >
      {/* Editorial Header */}
      <div className="border-b border-[#D8D4CB]/50 dark:border-[#33322E]/70 pb-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <div className="space-y-2">
          <h2 className="font-serif-sc text-2xl sm:text-3xl text-[#1C1C1A] dark:text-[#EBE8E0] font-normal tracking-[0.15em]">
            先问问自己
          </h2>
          <p className="font-serif-sc text-xs sm:text-sm text-[#85837C] dark:text-[#9E9C94] tracking-wider leading-relaxed">
            在听见其他视角之前，你对这一卦有什么直觉与感受？
          </p>
        </div>

        {savedBadge && (
          <span className="inline-flex items-center gap-1 text-xs text-[#9A3F35] dark:text-[#D45B4F] font-serif-sc shrink-0">
            <Check className="w-3.5 h-3.5" />
            已记录
          </span>
        )}
      </div>

      {/* Writing Space */}
      <div className="space-y-2.5">
        <textarea
          id="input-self-reflection"
          rows={5}
          value={reflection}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="写下你看到卦象后的第一反应——哪怕只是几个词、一丝隐忧，或某个豁然开朗的念头……"
          className="w-full bg-[#EBE7DD]/25 dark:bg-[#1E1E1A]/50 border border-[#D8D4CB]/80 dark:border-[#33322E] focus:border-[#1C1C1A] dark:focus:border-[#EBE8E0] focus:bg-[#F5F2EA] dark:focus:bg-[#191916] text-sm sm:text-base font-serif-sc text-[#1C1C1A] dark:text-[#EBE8E0] placeholder:text-[#A8A59D]/70 dark:placeholder:text-[#6B6963] p-5 sm:p-6 leading-loose focus:outline-none transition-colors resize-y"
        />

        <div className="flex items-center justify-between text-xs text-[#A8A59D] dark:text-[#6B6963] font-serif-sc">
          <span>此段文字将一并带入下方提示词与个人卦历</span>
          <span className="tabular-nums">{reflection.length} 字</span>
        </div>
      </div>
    </section>
  );
}
