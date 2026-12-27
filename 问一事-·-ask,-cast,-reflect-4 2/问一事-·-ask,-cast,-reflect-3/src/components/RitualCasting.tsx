import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CoinThrow, Line, CastingResult, CoinValue } from '../types/divination';
import { throwThreeCoins, createLineFromThrow } from '../lib/divination/coin';
import { buildCastingResult } from '../lib/divination/hexagramResolver';
import { ritualAudio } from '../lib/audio';
import { CoinVisual } from './CoinVisual';
import { HexagramSymbol } from './HexagramSymbol';

interface RitualCastingProps {
  question: string;
  onCastingComplete: (result: CastingResult) => void;
  onCancel: () => void;
}

export function RitualCasting({ question, onCastingComplete, onCancel }: RitualCastingProps) {
  const [currentPosition, setCurrentPosition] = useState<number>(1);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [isComplete, setIsComplete] = useState<boolean>(false);

  const [currentCoins, setCurrentCoins] = useState<[CoinValue, CoinValue, CoinValue]>([3, 2, 3]);
  const [recordedThrows, setRecordedThrows] = useState<CoinThrow[]>([]);
  const [recordedLines, setRecordedLines] = useState<Line[]>([]);

  const finalResultRef = useRef<CastingResult | null>(null);

  const executeThrow = useCallback(() => {
    if (isFlipping || isComplete || currentPosition > 6) return;

    setIsFlipping(true);
    ritualAudio.playCoinSound();

    const throwResult = throwThreeCoins(currentPosition);
    const newLine = createLineFromThrow(throwResult);

    setTimeout(() => {
      setCurrentCoins(throwResult.coins);
      setIsFlipping(false);

      ritualAudio.playYaoSound(newLine.type === 'yang', newLine.changing);

      const nextThrows = [...recordedThrows, throwResult];
      const nextLines = [...recordedLines, newLine];

      setRecordedThrows(nextThrows);
      setRecordedLines(nextLines);

      if (currentPosition < 6) {
        setCurrentPosition((prev) => prev + 1);
      } else {
        setIsComplete(true);
        ritualAudio.playHexagramCompleteSound();

        const fullResult = buildCastingResult(question, nextThrows, nextLines);
        finalResultRef.current = fullResult;

        setTimeout(() => {
          if (finalResultRef.current) {
            onCastingComplete(finalResultRef.current);
          }
        }, 1600);
      }
    }, 1600);
  }, [isFlipping, isComplete, currentPosition, recordedThrows, recordedLines, question, onCastingComplete]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        executeThrow();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [executeThrow]);

  return (
    <div
      id="ritual-casting-screen"
      onClick={!isComplete && !isFlipping ? executeThrow : undefined}
      className="relative min-h-[75vh] w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-14 flex flex-col items-center justify-between cursor-pointer select-none"
    >
      {/* Top Inquiry Banner */}
      <div className="w-full flex items-center justify-between gap-4 text-xs text-[#85837C] dark:text-[#9E9C94] border-b border-[#D8D4CB]/40 dark:border-[#33322E]/70 pb-5">
        <div className="flex items-center gap-1.5 max-w-md truncate font-serif-sc">
          <span className="text-[#1C1C1A] dark:text-[#EBE8E0] shrink-0">问事：</span>
          <span className="truncate">「{question}」</span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onCancel();
          }}
          className="text-[#85837C] dark:text-[#9E9C94] hover:text-[#9A3F35] dark:hover:text-[#D45B4F] transition-colors whitespace-nowrap shrink-0 font-serif-sc tracking-wider cursor-pointer"
        >
          重问
        </button>
      </div>

      {/* Center Stage */}
      <div className="my-auto flex flex-col items-center justify-center space-y-12 py-10">
        <AnimatePresence mode="wait">
          {!isComplete ? (
            <motion.div
              key={`step-${currentPosition}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="text-center space-y-2.5"
            >
              <h2 className="font-serif-sc text-3xl sm:text-4xl text-[#1C1C1A] dark:text-[#EBE8E0] tracking-[0.18em] tabular-nums">
                第 {currentPosition} 爻
              </h2>
              <p className="text-xs sm:text-sm text-[#85837C] dark:text-[#9E9C94] font-serif-sc tracking-widest">
                {isFlipping ? '铜钱落定中…' : `共六爻，轻触任意处起爻`}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="complete-state"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-center space-y-2.5"
            >
              <h2 className="font-serif-sc text-4xl sm:text-5xl text-[#9A3F35] dark:text-[#D45B4F] tracking-[0.25em] pl-[0.25em]">
                卦成
              </h2>
              <p className="text-xs sm:text-sm text-[#85837C] dark:text-[#9E9C94] font-serif-sc tracking-widest">
                六爻已定，凝视片刻
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Three Bronze Coins */}
        <div className="flex items-center justify-center gap-5 sm:gap-10 py-2">
          {currentCoins.map((coinVal, idx) => (
            <CoinVisual
              key={idx}
              value={coinVal}
              isFlipping={isFlipping}
              delayIndex={idx}
              size="normal"
            />
          ))}
        </div>

        {/* Emerging Hexagram */}
        <div className="pt-4 flex flex-col items-center space-y-4">
          <div className="text-[11px] text-[#A8A59D] dark:text-[#6B6963] font-serif-sc tracking-[0.2em]">
            {recordedLines.length === 0 ? '初爻待起' : `已成 ${recordedLines.length} / 6 爻`}
          </div>

          <div className="px-8 py-6 min-w-[220px] min-h-[140px] flex items-center justify-center">
            {recordedLines.length > 0 ? (
              <HexagramSymbol
                lines={recordedLines}
                size="large"
                highlightChanging={true}
                showLabels={true}
                activeLineIndex={currentPosition}
              />
            ) : (
              <div className="w-36 h-px bg-[#D8D4CB]/60 dark:bg-[#33322E]" />
            )}
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="w-full flex flex-col items-center text-center space-y-3 pt-8 border-t border-[#D8D4CB]/40 dark:border-[#33322E]/70">
        {!isComplete ? (
          <button
            type="button"
            disabled={isFlipping}
            onClick={(e) => {
              e.stopPropagation();
              executeThrow();
            }}
            className="px-10 py-3 bg-[#1C1C1A] hover:bg-[#9A3F35] text-[#F5F2EA] dark:bg-[#EBE8E0] dark:text-[#141412] dark:hover:bg-[#D45B4F] dark:hover:text-[#F5F2EA] font-serif-sc text-sm tracking-[0.2em] transition-all duration-300 cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {isFlipping ? '起爻中…' : `掷铜钱 · 第 ${currentPosition} 爻`}
          </button>
        ) : (
          <span className="text-xs text-[#9A3F35] dark:text-[#D45B4F] font-serif-sc tracking-widest">
            正在展开卦象…
          </span>
        )}

        <span className="text-[11px] text-[#A8A59D] dark:text-[#6B6963] font-serif-sc tracking-wider hidden sm:inline-block">
          也可按空格或回车起爻
        </span>
      </div>
    </div>
  );
}
