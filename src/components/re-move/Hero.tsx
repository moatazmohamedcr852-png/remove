'use client'

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Activity, ShieldCheck } from "lucide-react";
import MagneticButton from "./MagneticButton";

interface HeroProps {
  active: boolean;
  onNext: () => void;
}

// Card pool — premium product + human imagery, distributed across 3 rows.
// Each card carries a clinical/technical caption consistent with RehabAssist-ESP32.
const ROW_A = [
  { src: "/re-move/img-5.png", title: "RehabAssist-ESP32", tag: "ARCH · 01" },
  { src: "/re-move/img-2.png", title: "Adaptive arm geometry", tag: "MECH · 02" },
  { src: "/re-move/img-7.png", title: "Patient on first session", tag: "USE · 03" },
  { src: "/re-move/img-4.png", title: "Brushed joint detail", tag: "PART · 04" },
];

const ROW_B = [
  { src: "/re-move/img-3.png", title: "Shoulder articulation", tag: "MECH · 05" },
  { src: "/re-move/img-9.png", title: "Motor + IMU assembly", tag: "CORE · 06" },
  { src: "/re-move/img-8.png", title: "Brushless drive unit", tag: "DRIVE · 07" },
  { src: "/re-move/img-1.png", title: "Exploded component map", tag: "BOM · 08" },
];

const ROW_C = [
  { src: "/re-move/img-10.png", title: "Calibration ring", tag: "CAL · 09" },
  { src: "/re-move/img-6.png", title: "End-effector module", tag: "END · 10" },
  { src: "/re-move/img-5.png", title: "Therapist-paired setup", tag: "PAIR · 11" },
  { src: "/re-move/img-2.png", title: "Range-of-motion path", tag: "ROM · 12" },
];

export default function Hero({ active, onNext }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const rowARef = useRef<HTMLDivElement>(null);
  const rowBRef = useRef<HTMLDivElement>(null);
  const rowCRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef(0);

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const sx = useSpring(mouseX, { damping: 40, stiffness: 120, mass: 0.6 });
  const sy = useSpring(mouseY, { damping: 40, stiffness: 120, mass: 0.6 });

  const rowAX = useTransform(sx, [-0.5, 0.5], [60, -60]);
  const rowBX = useTransform(sx, [-0.5, 0.5], [-80, 80]);
  const rowCX = useTransform(sx, [-0.5, 0.5], [40, -40]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const rotateZ = useTransform(sx, [-0.5, 0.5], [-1.5, 1.5]);
  const opacity = useTransform(sy, [-0.5, 0.5], [0.85, 1]);

  const drift = (offset: number, speed: number) => Math.sin((timeRef.current * speed + offset) * 0.5) * 18;

  useEffect(() => {
    setMounted(true);
    let raf: number;
    let start = performance.now();
    const loop = (now: number) => {
      timeRef.current = (now - start) / 1000;
      // Update marginLeft via refs to avoid re-renders and hydration mismatches
      if (rowARef.current) rowARef.current.style.marginLeft = `${drift(0, 0.3)}px`;
      if (rowBRef.current) rowBRef.current.style.marginLeft = `${drift(2, 0.25)}px`;
      if (rowCRef.current) rowCRef.current.style.marginLeft = `${drift(4, 0.35)}px`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener('mousemove', handleMove);
    return () => container.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={containerRef}
      className="remove-panel"
      aria-label="Re-Move — RehabAssist-ESP32 hero"
      style={{
        background:
          "radial-gradient(ellipse 90% 70% at 50% 50%, rgba(107, 143, 113, 0.10), transparent 60%), var(--background)",
      }}
    >
      {/* Quiet structural blobs — sage and titanium, never a glow */}
      <div
        aria-hidden
        className="absolute -top-32 -right-20 w-[36rem] h-[36rem] rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--coral), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-20 w-[32rem] h-[32rem] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--marigold), transparent 70%)" }}
      />

      {/* Parallax rows */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-center gap-4 md:gap-6 opacity-55 sm:opacity-70 md:opacity-100"
        style={{
          rotateX,
          rotateZ,
          opacity,
          transformPerspective: 1200,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={mounted ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          ref={rowARef}
          className="hero-row"
          style={{ x: rowAX }}
        >
          {[...ROW_A, ...ROW_A].map((card, i) => (
            <HeroCard key={`a-${i}`} card={card} index={i} mounted={mounted} />
          ))}
        </motion.div>

        <motion.div
          ref={rowBRef}
          className="hero-row"
          style={{ x: rowBX, opacity: 0.75 }}
        >
          {[...ROW_B, ...ROW_B].map((card, i) => (
            <HeroCard key={`b-${i}`} card={card} index={i} mounted={mounted} />
          ))}
        </motion.div>

        <motion.div
          ref={rowCRef}
          className="hero-row"
          style={{ x: rowCX }}
        >
          {[...ROW_C, ...ROW_C].map((card, i) => (
            <HeroCard key={`c-${i}`} card={card} index={i} mounted={mounted} />
          ))}
        </motion.div>
      </motion.div>

      {/* Center hero text with backdrop for readability */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-5 pt-28 pb-24 md:pt-20 md:pb-16 pointer-events-none">
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div
            className="w-[60rem] h-[40rem] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at center, rgba(250, 248, 245, 0.95) 0%, rgba(250, 248, 245, 0.78) 35%, rgba(250, 248, 245, 0) 70%)",
            }}
          />
        </div>
        <div className="relative pointer-events-auto flex flex-col items-center max-w-4xl">
          <motion.div
            initial={false}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="remove-tag pointer-events-auto" data-cursor="hover">
              <Activity size={12} strokeWidth={2.5} />
              Wearable rehabilitation · ESP32-class
            </span>
          </motion.div>

          <motion.h1
            className="font-display text-[clamp(4rem,18vw,9.5rem)] leading-[0.95] tracking-tight mt-5 md:mt-6"
            style={{ color: "var(--cocoa)", fontWeight: 600 }}
            initial={false}
            animate={mounted ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 1.2 }}
          >
            <span className="block">
              <HeroChar text="Re" delay={0.5} />
              <span
                className="inline-block mx-1 align-baseline"
                suppressHydrationWarning
                style={{
                  width: "0.1em",
                  height: "0.55em",
                  background: "linear-gradient(180deg, var(--coral), var(--rust))",
                  borderRadius: "999px",
                  transform: "translateY(0.18em)",
                  opacity: mounted ? 0 : 1,
                  animation: mounted ? "remove-bar-rise 0.8s 0.9s forwards" : "none",
                }}
              />
              <HeroChar text="Move" delay={0.7} />
            </span>
          </motion.h1>

          <motion.p
            className="mt-5 md:mt-8 max-w-2xl text-base sm:text-lg md:text-2xl leading-relaxed"
            style={{ color: "var(--cocoa)", opacity: 0.82 }}
            initial={false}
            animate={mounted ? { opacity: 0.82, y: 0 } : {}}
            transition={{ delay: 1.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            A wearable AI-ready platform that guides patients through prescribed arm
            exercises — and keeps therapists in full clinical control.
            <br />
            <em className="font-display italic" style={{ color: "var(--coral)" }}>
              Strength comes back, one session at a time.
            </em>
          </motion.p>

          <motion.div
            className="mt-7 md:mt-10 flex w-full max-w-sm flex-col sm:max-w-none sm:w-auto sm:flex-row gap-3 sm:gap-4 pointer-events-auto"
            initial={false}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <MagneticButton onClick={onNext}>
              <button className="remove-btn-primary" data-cursor="hover">
                See how it works
                <ArrowRight size={18} strokeWidth={2.4} />
              </button>
            </MagneticButton>
            <MagneticButton distance={0.25} onClick={onNext}>
              <button className="remove-btn-ghost" data-cursor="hover">
                <ShieldCheck size={16} strokeWidth={2.2} />
                Request a clinical demo
              </button>
            </MagneticButton>
          </motion.div>

          {/* Clinical trust strip */}
          <motion.div
            className="mt-8 md:mt-12 flex flex-wrap items-center justify-center gap-x-4 md:gap-x-8 gap-y-2 font-mono-display text-[11px] sm:text-xs md:text-sm tracking-widest uppercase"
            style={{ color: "var(--cocoa)", opacity: 0.55 }}
            initial={false}
            animate={mounted ? { opacity: 0.55 } : {}}
            transition={{ delay: 1.9, duration: 1 }}
          >
            <span>ESP32 · Dual-core · 240 MHz</span>
            <span style={{ color: "var(--marigold)" }}>·</span>
            <span>BLE 5.0 · OTA updatable</span>
            <span style={{ color: "var(--marigold)" }}>·</span>
            <span>ISO 13485-ready safety layer</span>
            <span style={{ color: "var(--marigold)" }}>·</span>
            <span>3 operation modes</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom marquee tagline */}
      <motion.div
        className="absolute bottom-4 md:bottom-6 left-0 right-0 overflow-hidden pointer-events-none hidden sm:block"
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="remove-marquee">
          {[0, 1].map((rep) => (
            <div key={rep} className="flex items-center gap-8 pr-8">
              {[
                "RehabAssist-ESP32",
                "·",
                "Record · Assist · Calibrate",
                "·",
                "Therapist-in-the-loop",
                "·",
                "Adaptive shoulder & elbow support",
                "·",
                "Built for recovery, designed with clinicians",
                "·",
              ].map((text, i) => (
                <span
                  key={`${rep}-${i}`}
                  className="font-display italic text-2xl md:text-3xl whitespace-nowrap"
                  style={{ color: "var(--cocoa)", opacity: 0.30 }}
                >
                  {text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>

      <style>{`
        @keyframes remove-bar-rise {
          from { opacity: 0; transform: translateY(0.18em) scaleY(0); }
          to { opacity: 1; transform: translateY(0.18em) scaleY(1); }
        }
      `}</style>
    </section>
  );
}

function HeroChar({ text, delay }: { text: string; delay: number }) {
  return (
    <>
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={false}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{
            delay: delay + i * 0.08,
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: "inline-block" }}
        >
          {ch}
        </motion.span>
      ))}
    </>
  );
}

interface HeroCardProps {
  card: { src: string; title: string; tag: string };
  index: number;
  mounted: boolean;
}

function HeroCard({ card, index, mounted }: HeroCardProps) {
  return (
    <motion.div
      className="hero-card"
      initial={{ opacity: 0, y: 60, rotate: -4 }}
      animate={mounted ? { opacity: 1, y: 0, rotate: 0 } : {}}
      transition={{
        delay: 0.6 + index * 0.05,
        duration: 1.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ scale: 1.04, y: -10 }}
      data-cursor="hover"
    >
      {/* Warm color grade applied to dark/blue source images so they sit in the Shell White palette */}
      <img
        src={card.src}
        alt={card.title}
        loading="lazy"
        style={{
          filter:
            "sepia(0.18) hue-rotate(-12deg) saturate(0.82) brightness(0.94) contrast(1.05)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 40%, rgba(27, 32, 39, 0.78) 100%)",
        }}
      />
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
        <span className="font-display text-lg leading-tight">{card.title}</span>
        <span className="font-mono-display text-[10px] tracking-widest opacity-75">
          {card.tag}
        </span>
      </div>
      <span
        className="absolute top-3 right-3 w-2 h-2 rounded-full"
        style={{ background: "var(--coral)", boxShadow: "0 0 8px var(--coral)" }}
      />
    </motion.div>
  );
}
