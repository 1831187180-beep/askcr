import { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sun, Moon } from 'lucide-react';
import { ritualAudio } from '../lib/audio';

interface HeaderProps {
  currentView: 'home' | 'casting' | 'result' | 'journal';
  onNavigateHome: () => void;
  onNavigateJournal: () => void;
  onOpenAbout: () => void;
  journalCount: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({
  currentView,
  onNavigateHome,
  onNavigateJournal,
  onOpenAbout,
  journalCount,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [audioEnabled, setAudioEnabled] = useState(true);

  useEffect(() => {
    ritualAudio.enabled = audioEnabled;
  }, [audioEnabled]);

  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
  };

  return (
    <header
      id="app-header"
      className="w-full max-w-4xl mx-auto px-6 sm:px-8 py-6 md:py-9 flex items-center justify-between gap-8 border-b border-[#D8D4CB]/50 dark:border-[#33322E]/70 select-none transition-colors duration-300"
    >
      {/* Brand Wordmark */}
      <button
        id="btn-brand-home"
        onClick={onNavigateHome}
        className="font-serif-sc text-xl md:text-2xl font-normal tracking-[0.2em] text-[#1C1C1A] dark:text-[#EBE8E0] hover:text-[#9A3F35] dark:hover:text-[#D45B4F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        问一事
      </button>

      {/* Quiet Editorial Navigation */}
      <nav className="flex items-center gap-5 sm:gap-7 text-xs sm:text-sm font-serif-sc">
        {currentView !== 'home' && (
          <button
            id="btn-new-cast-header"
            onClick={onNavigateHome}
            className="text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0] transition-colors tracking-widest whitespace-nowrap shrink-0 cursor-pointer"
          >
            新卦
          </button>
        )}

        <button
          id="btn-nav-journal"
          onClick={onNavigateJournal}
          className={`transition-colors tracking-widest whitespace-nowrap shrink-0 cursor-pointer ${
            currentView === 'journal'
              ? 'text-[#1C1C1A] dark:text-[#EBE8E0] underline underline-offset-8 decoration-[#9A3F35] dark:decoration-[#D45B4F]'
              : 'text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0]'
          }`}
        >
          卦历
          {journalCount > 0 && (
            <span className="ml-1 text-[11px] opacity-60 tabular-nums">({journalCount})</span>
          )}
        </button>

        <button
          id="btn-about-modal"
          onClick={onOpenAbout}
          className="text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0] transition-colors tracking-widest whitespace-nowrap shrink-0 cursor-pointer"
        >
          关于
        </button>

        <div className="flex items-center gap-1.5 pl-2 border-l border-[#D8D4CB]/60 dark:border-[#33322E]">
          <button
            id="btn-toggle-sound"
            onClick={toggleAudio}
            className={`p-1.5 transition-colors cursor-pointer ${
              audioEnabled
                ? 'text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0]'
                : 'text-[#A8A59D] dark:text-[#6B6963]'
            }`}
            title={audioEnabled ? '关闭音效' : '开启音效'}
            aria-label={audioEnabled ? '关闭音效' : '开启音效'}
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            id="btn-toggle-theme"
            onClick={onToggleTheme}
            className="p-1.5 text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0] transition-colors cursor-pointer"
            title={theme === 'dark' ? '切换浅色' : '切换暗色'}
            aria-label={theme === 'dark' ? '切换浅色' : '切换暗色'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
