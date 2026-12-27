export function Footer() {
  return (
    <footer
      id="app-footer"
      className="w-full max-w-4xl mx-auto px-6 sm:px-8 py-14 md:py-20 mt-20 border-t border-[#D8D4CB]/50 dark:border-[#33322E]/70 text-center select-none transition-colors duration-300"
    >
      <div className="space-y-3">
        <p className="font-serif-sc text-sm text-[#1C1C1A]/85 dark:text-[#EBE8E0]/85 tracking-[0.2em]">
          问一事，起一卦。先听听自己，再听听 AI。
        </p>
        <p className="text-xs text-[#85837C] dark:text-[#9E9C94] font-serif-sc tracking-widest">
          古法起爻 · 自主反思 · 本地留存
        </p>
      </div>
    </footer>
  );
}
