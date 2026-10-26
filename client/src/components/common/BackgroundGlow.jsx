export default function BackgroundGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden">
      {/* Bottom-right glow */}
      <div className="absolute bottom-0 right-[-10%] h-[600px] w-[600px] rounded-full bg-red-500/5 dark:bg-red-900/15 blur-[100px]" />

      {/* Left ambient glow */}
      <div className="absolute left-[-15%] top-[30%] h-[500px] w-[500px] rounded-full bg-slate-300/20 dark:bg-neutral-600/10 blur-[90px]" />

      {/* Vertical fade overlay (adapts cleanly to light and dark) */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-100/40 via-transparent to-slate-100/40 dark:from-[#030005] dark:via-transparent dark:to-[#030005] opacity-80" />
    </div>
  );
}
