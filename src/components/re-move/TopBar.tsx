'use client'

import { useState, useEffect } from "react";

interface TopBarProps {
  activeIndex: number;
  onNavigate: (index: number) => void;
  panelCount: number;
}

export default function TopBar({ activeIndex, onNavigate, panelCount }: TopBarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setScrolled(activeIndex > 0);
  }, [activeIndex]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 py-5 transition-all duration-500 bg-gradient-to-b from-[var(--background)]/80 to-transparent"
      style={{
        transform: scrolled ? 'translateY(0)' : 'translateY(0)',
      }}
    >
      <button
        onClick={() => onNavigate(0)}
        className="flex items-center gap-2.5 group"
        aria-label="Re-Move home"
      >
        <span
          className="grid place-items-center w-9 h-9 rounded-full transition-transform duration-500 group-hover:rotate-180"
          style={{
            background: 'linear-gradient(135deg, var(--coral), var(--rust))',
            boxShadow: '0 6px 20px rgba(107, 143, 113, 0.30)',
          }}
        >
          <span
            className="block w-3 h-3 rounded-full"
            style={{ background: 'var(--cream)' }}
          />
        </span>
        <span className="font-display text-xl font-semibold tracking-tight text-[var(--cocoa)]">
          Re<span style={{ color: 'var(--coral)' }}>-</span>Move
        </span>
      </button>

      <nav className="hidden md:flex items-center gap-1" aria-label="Top navigation">
        {['Re-Move', 'Solution', 'How it works', 'Stories', 'Request demo', 'Contact'].map((label, i) => (
          <button
            key={label}
            onClick={() => onNavigate(i)}
            className="px-3.5 py-1.5 text-xs font-mono-display tracking-wider uppercase rounded-full transition-all duration-300"
            style={{
              background: activeIndex === i ? 'var(--cocoa)' : 'transparent',
              color: activeIndex === i ? 'var(--cream)' : 'var(--cocoa)',
              opacity: activeIndex === i ? 1 : 0.55,
            }}
            onMouseEnter={(e) => {
              if (activeIndex !== i) {
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.background = 'rgba(107, 143, 113, 0.10)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeIndex !== i) {
                e.currentTarget.style.opacity = '0.55';
                e.currentTarget.style.background = 'transparent';
              }
            }}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="hidden md:flex items-center gap-3">
        <span
          className="font-mono-display text-xs tracking-widest text-[var(--cocoa)] opacity-60"
        >
          {String(activeIndex + 1).padStart(2, '0')} / {String(panelCount).padStart(2, '0')}
        </span>
      </div>
    </header>
  );
}
