import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { CastingResult, Line } from '../types/divination';
import { TRIGRAMS } from '../data/trigrams';
import { HexagramSymbol } from './HexagramSymbol';

interface HexagramResultProps {
  result: CastingResult;
}

export function HexagramResult({ result }: HexagramResultProps) {
  const { originalHexagram, changedHexagram, changingLines, question } = result;
  const isChanging = changingLines.length > 0;

  const upperOrig = TRIGRAMS[originalHexagram.upperTrigram];
  const lowerOrig = TRIGRAMS[originalHexagram.lowerTrigram];
  const upperChanged = TRIGRAMS[changedHexagram.upperTrigram];
  const lowerChanged = TRIGRAMS[changedHexagram.lowerTrigram];

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    guaCi: true,
    xiangCi: true,
    yaoCi: true,
    tuanCi: false,
  });

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="hexagram-result-section" className="w-full max-w-3xl mx-auto space-y-16 sm:space-y-20">
      {/* 1. Top Question & Date */}
      <div className="text-center space-y-3 border-b border-[#D8D4CB]/50 dark:border-[#33322E]/70 pb-10">
        <span className="text-xs tracking-[0.2em] text-[#A8A59D] dark:text-[#6B6963] font-serif-sc tabular-nums block">
          {new Date(result.timestamp).toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </span>
        <h2 className="text-base sm:text-lg font-serif-sc text-[#1C1C1A] dark:text-[#EBE8E0] tracking-wider leading-relaxed max-w-xl mx-auto">
          「{question}」
        </h2>
      </div>

      {/* 2. Hexagram Centerpiece */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 py-4">
        {/* Original Hexagram */}
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="space-y-2">
            <span className="text-xs tracking-[0.2em] text-[#85837C] dark:text-[#9E9C94] font-serif-sc tabular-nums">
              第 {originalHexagram.id} 卦 · 本卦
            </span>
            <h1 className="font-serif-sc text-4xl sm:text-5xl text-[#1C1C1A] dark:text-[#EBE8E0] font-normal tracking-[0.15em] pl-[0.15em]">
              {originalHexagram.chineseName}
            </h1>
          </div>

          <div className="py-4 px-6">
            <HexagramSymbol
              lines={result.lines}
              size="hero"
              highlightChanging={true}
              showLabels={true}
              animateReveal={true}
            />
          </div>

          <div className="text-xs text-[#85837C] dark:text-[#9E9C94] font-serif-sc tracking-wider space-y-1">
            <p>上{upperOrig.chineseName}为{upperOrig.naturalElement}（{upperOrig.attribute}）</p>
            <p>下{lowerOrig.chineseName}为{lowerOrig.naturalElement}（{lowerOrig.attribute}）</p>
          </div>
        </div>

        {/* Transition & Changed Hexagram */}
        {isChanging && (
          <>
            <div className="flex flex-col items-center justify-center text-[#9A3F35] dark:text-[#D45B4F] py-2">
              <span className="text-xs font-serif-sc tracking-widest mb-2 tabular-nums">
                {changingLines.length} 爻动
              </span>
              <ArrowRight className="w-5 h-5 hidden md:block stroke-[1.5]" />
              <div className="w-px h-8 bg-[#D8D4CB] dark:bg-[#33322E] md:hidden my-1" />
            </div>

            <div className="flex flex-col items-center text-center space-y-6">
              <div className="space-y-2">
                <span className="text-xs tracking-[0.2em] text-[#85837C] dark:text-[#9E9C94] font-serif-sc tabular-nums">
                  第 {changedHexagram.id} 卦 · 变卦
                </span>
                <h2 className="font-serif-sc text-4xl sm:text-5xl text-[#1C1C1A] dark:text-[#EBE8E0] font-normal tracking-[0.15em] pl-[0.15em]">
                  {changedHexagram.chineseName}
                </h2>
              </div>

              <div className="py-4 px-6">
                <HexagramSymbol
                  lines={result.changedLines}
                  size="hero"
                  highlightChanging={false}
                  showLabels={true}
                  animateReveal={true}
                />
              </div>

              <div className="text-xs text-[#85837C] dark:text-[#9E9C94] font-serif-sc tracking-wider space-y-1">
                <p>上{upperChanged.chineseName}为{upperChanged.naturalElement}</p>
                <p>下{lowerChanged.chineseName}为{lowerChanged.naturalElement}</p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* 3. Overview Reading Note */}
      {originalHexagram.overview && (
        <div className="py-8 px-6 sm:px-10 border-y border-[#D8D4CB]/60 dark:border-[#33322E] text-center space-y-3">
          <span className="text-xs font-serif-sc tracking-[0.25em] text-[#9A3F35] dark:text-[#D45B4F]">
            象义导读
          </span>
          <p className="font-serif-sc text-sm sm:text-base text-[#1C1C1A] dark:text-[#EBE8E0] leading-loose max-w-2xl mx-auto">
            {originalHexagram.overview}
          </p>
        </div>
      )}

      {/* 4. Classical Texts (Clean Hairline Accordion) */}
      <div className="space-y-2 pt-2">
        <h3 className="font-serif-sc text-base text-[#1C1C1A] dark:text-[#EBE8E0] tracking-[0.2em] pb-4 border-b border-[#D8D4CB]/60 dark:border-[#33322E]">
          经传原文
        </h3>

        {/* 卦辞 */}
        <div className="border-b border-[#D8D4CB]/50 dark:border-[#33322E]/70">
          <button
            type="button"
            onClick={() => toggleSection('guaCi')}
            className="w-full py-5 flex items-center justify-between text-left hover:text-[#9A3F35] dark:hover:text-[#D45B4F] transition-colors cursor-pointer"
          >
            <span className="font-serif-sc text-sm font-medium tracking-[0.15em] text-[#1C1C1A] dark:text-[#EBE8E0]">
              卦辞
            </span>
            {expandedSections.guaCi ? (
              <ChevronUp className="w-4 h-4 text-[#85837C] dark:text-[#9E9C94]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#85837C] dark:text-[#9E9C94]" />
            )}
          </button>
          <AnimatePresence>
            {expandedSections.guaCi && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <p className="pb-6 text-sm sm:text-base font-serif-sc text-[#1C1C1A] dark:text-[#EBE8E0] leading-loose">
                  {originalHexagram.guaCi}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 象辞 */}
        <div className="border-b border-[#D8D4CB]/50 dark:border-[#33322E]/70">
          <button
            type="button"
            onClick={() => toggleSection('xiangCi')}
            className="w-full py-5 flex items-center justify-between text-left hover:text-[#9A3F35] dark:hover:text-[#D45B4F] transition-colors cursor-pointer"
          >
            <span className="font-serif-sc text-sm font-medium tracking-[0.15em] text-[#1C1C1A] dark:text-[#EBE8E0]">
              象辞
            </span>
            {expandedSections.xiangCi ? (
              <ChevronUp className="w-4 h-4 text-[#85837C] dark:text-[#9E9C94]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#85837C] dark:text-[#9E9C94]" />
            )}
          </button>
          <AnimatePresence>
            {expandedSections.xiangCi && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <p className="pb-6 text-sm sm:text-base font-serif-sc text-[#1C1C1A] dark:text-[#EBE8E0] leading-loose">
                  {originalHexagram.image}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 爻辞 */}
        <div className="border-b border-[#D8D4CB]/50 dark:border-[#33322E]/70">
          <button
            type="button"
            onClick={() => toggleSection('yaoCi')}
            className="w-full py-5 flex items-center justify-between text-left hover:text-[#9A3F35] dark:hover:text-[#D45B4F] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="font-serif-sc text-sm font-medium tracking-[0.15em] text-[#1C1C1A] dark:text-[#EBE8E0]">
                爻辞
              </span>
              <span className="text-xs text-[#A8A59D] dark:text-[#6B6963]" aria-hidden="true">·</span>
              <span className={`text-xs font-serif-sc tracking-wider ${
                isChanging ? 'text-[#9A3F35] dark:text-[#D45B4F]' : 'text-[#85837C] dark:text-[#9E9C94]'
              }`}>
                {isChanging ? `${changingLines.length} 处动爻` : '六爻静定'}
              </span>
            </div>
            {expandedSections.yaoCi ? (
              <ChevronUp className="w-4 h-4 text-[#85837C] dark:text-[#9E9C94]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#85837C] dark:text-[#9E9C94]" />
            )}
          </button>

          <AnimatePresence>
            {expandedSections.yaoCi && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pb-6 space-y-4 font-serif-sc">
                  {([
                    { pos: 6, text: originalHexagram.lineTexts.top },
                    { pos: 5, text: originalHexagram.lineTexts.fifth },
                    { pos: 4, text: originalHexagram.lineTexts.fourth },
                    { pos: 3, text: originalHexagram.lineTexts.third },
                    { pos: 2, text: originalHexagram.lineTexts.second },
                    { pos: 1, text: originalHexagram.lineTexts.initial },
                  ] as const).map((item) => {
                    const castLine = result.lines.find((l: Line) => l.position === item.pos);
                    const isLineChanging = castLine?.changing;

                    return (
                      <div
                        key={item.pos}
                        className={`p-4 transition-colors ${
                          isLineChanging
                            ? 'bg-[#9A3F35]/6 dark:bg-[#D45B4F]/12 border border-[#9A3F35]/25 dark:border-[#D45B4F]/30 text-[#1C1C1A] dark:text-[#EBE8E0]'
                            : 'text-[#85837C] dark:text-[#9E9C94]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs mb-1.5 tabular-nums">
                          <span className={isLineChanging ? 'text-[#9A3F35] dark:text-[#D45B4F] font-medium tracking-wider' : 'tracking-wider'}>
                            第 {item.pos} 爻 · {castLine?.name} · {castLine?.value === 9 ? '老阳' : castLine?.value === 6 ? '老阴' : castLine?.value === 7 ? '少阳' : '少阴'}
                          </span>
                          {isLineChanging && (
                            <span className="text-[#9A3F35] dark:text-[#D45B4F] text-xs tracking-wider">
                              动爻
                            </span>
                          )}
                        </div>
                        <p className="text-sm leading-loose">{item.text}</p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 彖传 */}
        {originalHexagram.tuanCi && (
          <div className="border-b border-[#D8D4CB]/50 dark:border-[#33322E]/70">
            <button
              type="button"
              onClick={() => toggleSection('tuanCi')}
              className="w-full py-5 flex items-center justify-between text-left hover:text-[#9A3F35] dark:hover:text-[#D45B4F] transition-colors cursor-pointer"
            >
              <span className="font-serif-sc text-sm font-medium tracking-[0.15em] text-[#1C1C1A] dark:text-[#EBE8E0]">
                彖传
              </span>
              {expandedSections.tuanCi ? (
                <ChevronUp className="w-4 h-4 text-[#85837C] dark:text-[#9E9C94]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#85837C] dark:text-[#9E9C94]" />
              )}
            </button>
            <AnimatePresence>
              {expandedSections.tuanCi && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-sm sm:text-base font-serif-sc text-[#1C1C1A] dark:text-[#EBE8E0] leading-loose">
                    {originalHexagram.tuanCi}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
