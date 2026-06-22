'use client'

interface ScrollHintProps {
  visible: boolean;
}

export default function ScrollHint({ visible }: ScrollHintProps) {
  return (
    <div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 hidden sm:flex flex-col items-center gap-3 transition-all duration-700 pointer-events-none"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate(-50%, 0)' : 'translate(-50%, 30px)',
      }}
    >
      <span className="font-mono-display text-[10px] tracking-[0.3em] uppercase text-[var(--cocoa)] opacity-70">
        Scroll · Swipe · Arrow Keys
      </span>
      <div className="relative w-7 h-12 rounded-full border-[1.5px] border-[var(--cocoa)] flex items-start justify-center p-1.5">
        <span
          className="block w-1.5 h-1.5 rounded-full"
          style={{
            background: 'var(--coral)',
            animation: 'remove-hint-scroll 2.2s ease-in-out infinite',
          }}
        />
      </div>
      <style>{`
        @keyframes remove-hint-scroll {
          0% { transform: translateY(0); opacity: 1; }
          70% { transform: translateY(18px); opacity: 0; }
          100% { transform: translateY(0); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
