import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        id="about-modal-backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1C1A]/40 backdrop-blur-xs select-none"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 8 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-xl bg-[#F5F2EA] dark:bg-[#191916] border border-[#D8D4CB] dark:border-[#33322E] shadow-xl p-7 sm:p-11 space-y-8 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#D8D4CB]/60 dark:border-[#33322E] pb-5">
            <h2 className="font-serif-sc text-2xl text-[#1C1C1A] dark:text-[#EBE8E0] tracking-[0.15em]">
              关于「问一事」
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="p-1 text-[#85837C] dark:text-[#9E9C94] hover:text-[#1C1C1A] dark:hover:text-[#EBE8E0] transition-colors cursor-pointer"
              aria-label="关闭"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Philosophy */}
          <div className="space-y-5 font-serif-sc text-sm leading-loose text-[#1C1C1A] dark:text-[#EBE8E0]">
            <p className="text-base text-[#9A3F35] dark:text-[#D45B4F] tracking-widest">
              问一事，起一卦。先听听自己，再听听 AI。
            </p>

            <p className="text-[#85837C] dark:text-[#9E9C94]">
              这是一个结合传统六爻起卦与现代自我反思的数字空间。我们不作宿命论断，也不将决断权交给算法。
            </p>

            <div className="py-4 px-5 bg-[#EBE7DD]/50 dark:bg-[#1E1E1A]/80 border border-[#D8D4CB]/60 dark:border-[#33322E]">
              <p className="text-xs text-[#85837C] dark:text-[#9E9C94] leading-relaxed tracking-wider">
                提问 &rarr; 掷钱起爻 &rarr; 观读原文 &rarr; 写下直觉 &rarr; 借问 AI &rarr; 回到自己
              </p>
            </div>
          </div>

          {/* Principles */}
          <div className="space-y-5 pt-1 font-serif-sc">
            <div className="space-y-1">
              <h4 className="text-sm font-medium text-[#1C1C1A] dark:text-[#EBE8E0] tracking-wider">
                AI 只是参考视角，不是最终权威
              </h4>
              <p className="text-xs text-[#85837C] dark:text-[#9E9C94] leading-loose">
                本站不代你下结论，仅提供不同风格的结构化提示词，供你自主带往常用大模型展开对话。
              </p>
            </div>

            <div className="space-y-1">
              <h4 className="text-sm font-medium text-[#1C1C1A] dark:text-[#EBE8E0] tracking-wider">
                严格遵循文王六十四卦体系
              </h4>
              <p className="text-xs text-[#85837C] dark:text-[#9E9C94] leading-loose">
                卦象由系统加密随机源与确定的二进制映射生成，忠实呈现本卦、动爻与变卦原文。
              </p>
            </div>

            <div className="space-y-1">
              <h4 className="text-sm font-medium text-[#1C1C1A] dark:text-[#EBE8E0] tracking-wider">
                记录仅留存于本机
              </h4>
              <p className="text-xs text-[#85837C] dark:text-[#9E9C94] leading-loose">
                所有问题、卦象与自省文字都保存在当前浏览器的本地存储中，不上传至任何服务器。
              </p>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="pt-5 border-t border-[#D8D4CB]/60 dark:border-[#33322E] flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-7 py-2.5 bg-[#1C1C1A] hover:bg-[#9A3F35] text-[#F5F2EA] dark:bg-[#EBE8E0] dark:text-[#141412] dark:hover:bg-[#D45B4F] dark:hover:text-[#F5F2EA] font-serif-sc text-xs tracking-widest transition-colors cursor-pointer"
            >
              返回
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
