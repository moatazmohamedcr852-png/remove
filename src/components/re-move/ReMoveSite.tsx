'use client'

import { useEffect, useRef, useState, useCallback } from "react";
import Hero from "./Hero";
import About from "./About";
import Features from "./Features";
import Comments from "./Comments";
import Buy from "./Buy";
import Contact from "./Contact";
import SideNav from "./SideNav";
import ProgressBar from "./ProgressBar";
import CustomCursor from "./CustomCursor";
import NoiseOverlay from "./NoiseOverlay";
import TopBar from "./TopBar";
import ScrollHint from "./ScrollHint";

export type PanelId = "hero" | "about" | "features" | "comments" | "buy" | "contact";

export interface PanelDef {
  id: PanelId;
  label: string;
  index: number;
}

const PANELS: PanelDef[] = [
  { id: "hero", label: "Re-Move", index: 0 },
  { id: "about", label: "Solution", index: 1 },
  { id: "features", label: "How It Works", index: 2 },
  { id: "comments", label: "Stories", index: 3 },
  { id: "buy", label: "Request Demo", index: 4 },
  { id: "contact", label: "Contact", index: 5 },
];

export default function ReMoveSite() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wheelAccumulator = useRef(0);
  const lastWheelTime = useRef(0);
  const touchStartY = useRef<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const goToPanel = useCallback((target: number) => {
    const clamped = Math.max(0, Math.min(PANELS.length - 1, target));
    if (clamped === activeIndex || isTransitioning) return;
    
    if (window.innerWidth <= 1024) {
      setActiveIndex(clamped);
      const panels = trackRef.current?.children;
      if (panels && panels[clamped]) {
        panels[clamped].scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    setIsTransitioning(true);
    setActiveIndex(clamped);
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${clamped * 100}vw)`;
    }
    window.setTimeout(() => setIsTransitioning(false), 1100);
  }, [activeIndex, isTransitioning]);

  // Wheel-driven horizontal navigation (vertical wheel → horizontal slide)
  useEffect(() => {
    if (isMobile) return;
    const handleWheel = (e: WheelEvent) => {
      const target = e.target as Node | null;
      if (target && target instanceof Element) {
        const scroller = target.closest('.remove-inner-scroll');
        if (scroller) {
          const { scrollTop, scrollHeight, clientHeight } = scroller as HTMLElement;
          const atTop = scrollTop <= 0;
          const atBottom = scrollTop + clientHeight >= scrollHeight - 1;
          if (e.deltaY > 0 && !atBottom) return;
          if (e.deltaY < 0 && !atTop) return;
        }
      }

      e.preventDefault();
      const now = Date.now();
      if (now - lastWheelTime.current > 200) {
        wheelAccumulator.current = 0;
      }
      lastWheelTime.current = now;
      wheelAccumulator.current += e.deltaY;

      if (Math.abs(wheelAccumulator.current) > 60 && !isTransitioning) {
        const direction = wheelAccumulator.current > 0 ? 1 : -1;
        wheelAccumulator.current = 0;
        goToPanel(activeIndex + direction);
      }
    };

    const container = containerRef.current;
    if (!container) return;
    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [activeIndex, isTransitioning, goToPanel]);

  // Touch swipe navigation
  useEffect(() => {
    if (isMobile) return;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      const endY = e.changedTouches[0].clientY;
      const delta = touchStartY.current - endY;
      if (Math.abs(delta) > 50 && !isTransitioning) {
        const direction = delta > 0 ? 1 : -1;
        goToPanel(activeIndex + direction);
      }
      touchStartY.current = null;
    };

    const container = containerRef.current;
    if (!container) return;
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [activeIndex, isTransitioning, goToPanel]);

  // Keyboard navigation
  useEffect(() => {
    if (isMobile) return;
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToPanel(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToPanel(activeIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToPanel(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToPanel(PANELS.length - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, goToPanel]);

  // Mobile scroll observer
  useEffect(() => {
    if (!isMobile) return;
    const container = trackRef.current;
    if (!container) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = Array.from(container.children).indexOf(entry.target);
          if (index !== -1) {
            setActiveIndex(index);
          }
        }
      });
    }, { threshold: 0.3 });

    Array.from(container.children).forEach(panel => observer.observe(panel));
    return () => observer.disconnect();
  }, [isMobile]);

  return (
    <main ref={containerRef} className="relative min-h-screen w-full overflow-x-hidden">
      <NoiseOverlay />
      <CustomCursor />
      <ProgressBar progress={(activeIndex + 1) / PANELS.length} />
      <TopBar activeIndex={activeIndex} onNavigate={goToPanel} panelCount={PANELS.length} />
      <SideNav panels={PANELS} activeIndex={activeIndex} onNavigate={goToPanel} />
      <ScrollHint visible={activeIndex === 0} />

      <div
        ref={trackRef}
        className="remove-track"
        style={{
          transform: `translateX(0)`,
          transition: "transform 1100ms cubic-bezier(0.76, 0, 0.24, 1)",
        }}
      >
        <Hero active={activeIndex === 0} onNext={() => goToPanel(1)} />
        <About active={activeIndex === 1} />
        <Features active={activeIndex === 2} />
        <Comments active={activeIndex === 3} />
        <Buy active={activeIndex === 4} onContact={() => goToPanel(5)} />
        <Contact active={activeIndex === 5} onBack={() => goToPanel(4)} />
      </div>
    </main>
  );
}
