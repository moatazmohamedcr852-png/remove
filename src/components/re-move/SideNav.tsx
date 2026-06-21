'use client'

import type { PanelDef } from "./ReMoveSite";

interface SideNavProps {
  panels: PanelDef[];
  activeIndex: number;
  onNavigate: (index: number) => void;
}

export default function SideNav({ panels, activeIndex, onNavigate }: SideNavProps) {
  return (
    <nav className="remove-side-nav" aria-label="Section navigation">
      {panels.map((panel) => (
        <button
          key={panel.id}
          className={`remove-dot ${activeIndex === panel.index ? 'is-active' : ''}`}
          onClick={() => onNavigate(panel.index)}
          aria-label={`Go to ${panel.label}`}
          aria-current={activeIndex === panel.index ? 'true' : undefined}
        >
          <span className="remove-dot-label">{panel.label}</span>
        </button>
      ))}
    </nav>
  );
}
