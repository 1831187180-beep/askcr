import { useState, FormEvent, KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface QuestionInputProps {
  onStartCasting: (question: string) => void;
  initialQuestion?: string;
}

const INSPIRATION_QUESTIONS = [
  '我是否应该接受这份新的工作机会？',
  '面对眼前的停滞，我该如何破局？',
  '这段关系接下来该如何相处？',
  '该继续坚持当前方向，还是适时调整？',
  '这次抉择中，我最该警惕什么？',
];

export function QuestionInput({ onStartCasting, initialQuestion = '' }: QuestionInputProps) {
  const [question, setQuestion] = useState(initialQuestion);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e?: FormEvent) => {
    if (e) e.preventDefault();
    const clean = question.trim();
    if (!clean) {
      setErrorMsg('请先写下你想问的一件事');
      return;
    }
    setErrorMsg('');
    onStartCasting(clean);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <motion.div
      id="question-input-stage"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-16 md:py-28 flex flex-col items-center text-center"
    >
      {/* Serene Title */}
      <div className="space-y-5 mb-14 md:mb-18">
        <h1 className="font-serif-sc text-4xl sm:text-5xl md:text-6xl font-normal tracking-[0.22em] text-[#1C1C1A] dark:text-[#EBE8E0] pl-[0.22em]">
          问一事
        </h1>
        <p className="font-serif-sc text-sm sm:text-base text-[#85837C] dark:text-[#9E9C94] tracking-[0.18em]">
          静下心来，写下此刻真正的困惑。
        </p>
      </div>

      {/* Main Input Form */}
      <form onSubmit={handleSubmit} className="w-full space-y-8">
        <div className="relative">
          <textarea
            id="input-user-question"
            rows={2}
            value={question}
            onChange={(e) => {
              setQuestion(e.target.value);
              if (errorMsg) setErrorMsg('');
            }}
            onKeyDown={handleKeyDown}
            placeholder="例如：我是否应该接受这份新的工作机会？"
            className="w-full bg-transparent border-b border-[#D8D4CB] dark:border-[#33322E] focus:border-[#1C1C1A] dark:focus:border-[#EBE8E0] text-lg sm:text-xl md:text-2xl font-serif-sc text-[#1C1C1A] dark:text-[#EBE8E0] placeholder:text-[#A8A59D]/65 dark:placeholder:text-[#6B6963] px-4 py-5 text-center focus:outline-none transition-colors resize-none leading-relaxed"
            autoFocus
          />
        </div>

        {errorMsg && (
          <p className="text-xs text-[#9A3F35] dark:text-[#D45B4F] font-serif-sc tracking-widest">
            {errorMsg}
          </p>
        )}

        {/* Primary Action */}
        <div className="pt-4">
          <button
            type="submit"
            id="btn-start-cast"
            className="group inline-flex items-center justify-center gap-3 px-10 sm:px-14 py-3.5 sm:py-4 bg-[#1C1C1A] hover:bg-[#9A3F35] text-[#F5F2EA] dark:bg-[#EBE8E0] dark:text-[#141412] dark:hover:bg-[#D45B4F] dark:hover:text-[#F5F2EA] font-serif-sc text-base tracking-[0.25em] transition-all duration-300 active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            <span className="pl-[0.25em]">起卦</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </form>

      {/* Quiet Suggested Questions */}
      <div className="mt-20 md:mt-24 w-full pt-10 border-t border-[#D8D4CB]/40 dark:border-[#33322E]/70">
        <p className="text-xs text-[#A8A59D] dark:text-[#6B6963] font-serif-sc tracking-[0.2em] mb-6">
          亦可参考
        </p>

        <div className="flex flex-col items-center gap-2.5">
          {INSPIRATION_QUESTIONS.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setQuestion(item);
                setErrorMsg('');
              }}
              className="text-xs sm:text-sm font-serif-sc text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0] transition-colors tracking-wider py-1 border-b border-transparent hover:border-[#D8D4CB] dark:hover:border-[#33322E] cursor-pointer"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
