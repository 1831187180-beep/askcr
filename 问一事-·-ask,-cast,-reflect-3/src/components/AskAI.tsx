import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, ExternalLink, Eye, EyeOff } from 'lucide-react';
import { CastingResult } from '../types/divination';
import { PROMPT_TEMPLATES, generateStructuredPrompt } from '../lib/prompts';

interface AskAIProps {
  result: CastingResult;
  selfThought: string;
  onSelectAiTool?: (toolName: string) => void;
}

const AI_PLATFORMS = [
  { name: 'ChatGPT', url: 'https://chatgpt.com', desc: '通用对话' },
  { name: 'Claude', url: 'https://claude.ai', desc: '深度思辨' },
  { name: 'Gemini', url: 'https://gemini.google.com', desc: '长文理解' },
  { name: 'Grok', url: 'https://grok.com', desc: '犀利直白' },
  { name: 'DeepSeek', url: 'https://chat.deepseek.com', desc: '逻辑推理' },
];

export function AskAI({ result, selfThought, onSelectAiTool }: AskAIProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('reflection');
  const [copied, setCopied] = useState<boolean>(false);
  const [showPromptPreview, setShowPromptPreview] = useState<boolean>(false);

  const activeTemplate =
    PROMPT_TEMPLATES.find((t) => t.id === selectedTemplateId) || PROMPT_TEMPLATES[0];
  const currentPrompt = generateStructuredPrompt(result, selectedTemplateId, selfThought);

  const handleCopyPrompt = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(currentPrompt);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = currentPrompt;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch (err) {
      console.error('Failed to copy prompt:', err);
    }
  };

  return (
    <section
      id="ask-ai-section"
      className="w-full max-w-3xl mx-auto space-y-10 pt-4"
    >
      {/* Editorial Header */}
      <div className="space-y-2 border-b border-[#D8D4CB]/50 dark:border-[#33322E]/70 pb-5">
        <h2 className="font-serif-sc text-2xl sm:text-3xl text-[#1C1C1A] dark:text-[#EBE8E0] font-normal tracking-[0.15em]">
          问问 AI
        </h2>
        <p className="font-serif-sc text-xs sm:text-sm text-[#85837C] dark:text-[#9E9C94] tracking-wider leading-relaxed">
          挑选一种对话语气，将卦象与你的直觉带给常用的 AI。
        </p>
      </div>

      {/* 1. Minimalist Prompt Style Selector */}
      <div className="space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PROMPT_TEMPLATES.map((tpl) => {
            const isSelected = selectedTemplateId === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelectedTemplateId(tpl.id)}
                className={`px-4 py-3 text-center font-serif-sc text-sm tracking-widest border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#1C1C1A] text-[#F5F2EA] border-[#1C1C1A] dark:bg-[#EBE8E0] dark:text-[#141412] dark:border-[#EBE8E0]'
                    : 'bg-transparent text-[#85837C] dark:text-[#9E9C94] border-[#D8D4CB]/80 dark:border-[#33322E] hover:border-[#1C1C1A] dark:hover:border-[#EBE8E0] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0]'
                }`}
              >
                {tpl.name}
              </button>
            );
          })}
        </div>

        {/* Selected Style Description */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTemplate.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 py-4 border-y border-[#D8D4CB]/40 dark:border-[#33322E]/60 font-serif-sc"
          >
            <p className="text-xs sm:text-sm text-[#1C1C1A] dark:text-[#EBE8E0] leading-relaxed">
              {activeTemplate.shortDesc}
            </p>
            <span className="text-xs text-[#85837C] dark:text-[#9E9C94] tracking-wider whitespace-nowrap shrink-0">
              {activeTemplate.focusTone}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. Copy & Preview Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-xs text-[#85837C] dark:text-[#9E9C94] font-serif-sc leading-relaxed">
          已含所问之事、本卦变卦、动爻爻辞与你的第一直觉
        </p>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setShowPromptPreview(!showPromptPreview)}
            className="px-4 py-2.5 text-xs font-serif-sc tracking-wider text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0] border border-[#D8D4CB] dark:border-[#33322E] hover:border-[#85837C] dark:hover:border-[#9E9C94] transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {showPromptPreview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showPromptPreview ? '收起' : '预览'}</span>
          </button>

          <button
            type="button"
            id="btn-copy-prompt"
            onClick={handleCopyPrompt}
            className={`px-6 py-2.5 font-serif-sc text-xs sm:text-sm tracking-[0.18em] transition-all duration-200 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              copied
                ? 'bg-[#9A3F35] text-[#F5F2EA] dark:bg-[#D45B4F]'
                : 'bg-[#1C1C1A] hover:bg-[#9A3F35] text-[#F5F2EA] dark:bg-[#EBE8E0] dark:text-[#141412] dark:hover:bg-[#D45B4F] dark:hover:text-[#F5F2EA]'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? '已复制' : '复制提示词'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Prompt Preview */}
      <AnimatePresence>
        {showPromptPreview && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-5 bg-[#EBE7DD]/45 dark:bg-[#161614] border border-[#D8D4CB]/70 dark:border-[#33322E] text-xs font-serif-sc text-[#1C1C1A] dark:text-[#EBE8E0] whitespace-pre-wrap leading-loose max-h-80 overflow-y-auto">
              {currentPrompt}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. External AI Links */}
      <div className="space-y-4 pt-4">
        <p className="text-xs text-[#A8A59D] dark:text-[#6B6963] font-serif-sc tracking-wider">
          复制后前往粘贴
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {AI_PLATFORMS.map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onSelectAiTool && onSelectAiTool(platform.name)}
              className="group py-3.5 px-3 border border-[#D8D4CB]/70 dark:border-[#33322E] hover:border-[#1C1C1A] dark:hover:border-[#EBE8E0] transition-colors text-center flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <div className="flex items-center gap-1 text-sm font-serif-sc text-[#1C1C1A] dark:text-[#EBE8E0] group-hover:text-[#9A3F35] dark:group-hover:text-[#D45B4F] transition-colors">
                <span>{platform.name}</span>
                <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100" />
              </div>
              <span className="text-[11px] font-serif-sc text-[#85837C] dark:text-[#9E9C94]">
                {platform.desc}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
