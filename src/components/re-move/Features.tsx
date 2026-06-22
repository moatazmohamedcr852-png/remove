'use client'

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  Hand,
  Crosshair,
  ShieldCheck,
  Bluetooth,
  BrainCircuit,
  Cpu,
  Lock,
  AlertTriangle,
  Gauge,
  Radio,
  Activity,
} from "lucide-react";

interface FeaturesProps {
  active: boolean;
}

interface ModeItem {
  id: number;
  title: string;
  tagline: string;
  content: string;
  icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  color: string;
  energy: number;
}

const MODES: ModeItem[] = [
  {
    id: 1,
    title: "Record",
    tagline: "Capture the therapist’s movement",
    content:
      "The therapist performs the desired exercise while wearing the device. ESP32 logs IMU + encoder data at 200 Hz into a signed prescription file. The file becomes the reference trajectory the patient will follow at home — no manual keyframe entry, no joint-angle guessing.",
    icon: Mic,
    color: "var(--coral)",
    energy: 96,
  },
  {
    id: 2,
    title: "Assist",
    tagline: "Guide the patient through every rep",
    content:
      "The patient straps in and starts a session. The brushless motor delivers up to 12 N·m of graded assistive torque, easing the arm along the recorded trajectory. If the patient can complete the rep unaided, the motor back-drives with near-zero resistance. If they cannot, the motor takes over smoothly — never jerky, never abrupt.",
    icon: Hand,
    color: "var(--rust)",
    energy: 88,
  },
  {
    id: 3,
    title: "Calibrate",
    tagline: "Tune range, limits, and pain threshold",
    content:
      "Before any prescription ships, the therapist runs a 90-second calibration: passive range of motion, active assist threshold, and the patient-specific pain limit. These three numbers hard-cap every subsequent session — firmware refuses any command that would exceed them.",
    icon: Crosshair,
    color: "var(--sage)",
    energy: 82,
  },
];

export default function Features({ active }: FeaturesProps) {
  const [activeId, setActiveId] = useState<number>(1);
  const [rotation, setRotation] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto-rotate the orbital
  useEffect(() => {
    if (!active) return;
    if (autoRotate) {
      intervalRef.current = setInterval(() => {
        setRotation((r) => (r + 0.25) % 360);
      }, 50);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [autoRotate, active]);

  // Auto-cycle through modes when active
  useEffect(() => {
    if (!active) return;
    const cycle = setInterval(() => {
      setActiveId((prev) => (prev % MODES.length) + 1);
    }, 6000);
    return () => clearInterval(cycle);
  }, [active]);

  const handleNodeClick = (id: number) => {
    setActiveId(id);
    setAutoRotate(false);
    const nodeIndex = MODES.findIndex((f) => f.id === id);
    const targetAngle = (nodeIndex / MODES.length) * 360;
    setRotation(270 - targetAngle);
    setTimeout(() => setAutoRotate(true), 4000);
  };

  const activeMode = MODES.find((f) => f.id === activeId) || MODES[0];

  return (
    <section
      className="remove-panel"
      aria-label="How it works — modes, safety, BLE, AI roadmap, technical highlights"
      style={{
        background:
          "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(107, 143, 113, 0.08), transparent 60%), var(--background)",
      }}
    >
      <div className="absolute inset-0 remove-inner-scroll">
        <div className="relative min-h-full flex flex-col">

          {/* ---------- A. Three Modes — orbital timeline ---------- */}
          <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center px-5 sm:px-8 lg:px-16 py-24 lg:py-12 gap-6 lg:gap-8">

            {/* Left side — orbital timeline (only 3 nodes for the 3 modes) */}
            <div className="relative flex items-center justify-center p-2 sm:p-4 lg:p-8">
              <div className="relative w-full max-w-[20rem] sm:max-w-[28rem] lg:max-w-[32rem] aspect-square" style={{ perspective: "1200px" }}>
                {/* Outer ring decorations */}
                <div
                  className="absolute inset-[8%] rounded-full border"
                  style={{ borderColor: "rgba(27, 32, 39, 0.10)" }}
                />
                <div
                  className="absolute inset-[20%] rounded-full border"
                  style={{ borderColor: "rgba(27, 32, 39, 0.08)" }}
                />
                <div
                  className="absolute inset-[32%] rounded-full border-2 border-dashed"
                  style={{ borderColor: "rgba(107, 143, 113, 0.20)" }}
                />

                {/* Center stone */}
                <div className="absolute inset-0 grid place-items-center">
                  <motion.div
                    className="relative grid place-items-center"
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div
                      className="absolute w-32 h-32 sm:w-44 sm:h-44 rounded-full opacity-25 blur-2xl"
                      style={{ background: `radial-gradient(circle, ${activeMode.color}, transparent 70%)` }}
                    />
                    <div
                      className="absolute w-24 h-24 sm:w-32 sm:h-32 rounded-full border-2 opacity-50"
                      style={{ borderColor: activeMode.color, animation: "remove-ping-soft 2.5s ease-out infinite" }}
                    />
                    <motion.div
                      key={activeMode.id}
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full grid place-items-center"
                      style={{
                        background: `linear-gradient(135deg, ${activeMode.color}, var(--cocoa))`,
                        boxShadow: `0 12px 40px ${activeMode.color}55, inset 0 1px 0 rgba(255,255,255,0.3)`,
                      }}
                    >
                      <activeMode.icon size={28} color="var(--cream)" strokeWidth={1.5} />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Orbital nodes */}
                <div
                  className="absolute inset-0"
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    transition: autoRotate ? 'none' : 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {MODES.map((mode, index) => {
                    const angle = (index / MODES.length) * 360;
                    const radian = (angle * Math.PI) / 180;
                    const radius = 42;
                    const x = Math.round((50 + radius * Math.cos(radian)) * 10000) / 10000;
                    const y = Math.round((50 + radius * Math.sin(radian)) * 10000) / 10000;
                    const Icon = mode.icon;
                    const isActive = mode.id === activeId;
                    return (
                      <div
                        key={mode.id}
                        className="absolute"
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          transform: `translate(-50%, -50%) rotate(${-rotation}deg)`,
                        }}
                      >
                        <button
                          onClick={() => handleNodeClick(mode.id)}
                          className="relative grid place-items-center"
                          data-cursor="hover"
                          aria-label={mode.title}
                        >
                          <div
                            className="absolute w-12 h-12 sm:w-16 sm:h-16 rounded-full opacity-0 transition-opacity duration-500"
                            style={{
                              background: `radial-gradient(circle, ${mode.color}55, transparent 70%)`,
                              opacity: isActive ? 1 : 0,
                            }}
                          />
                          {isActive && (
                            <span
                              className="absolute w-11 h-11 sm:w-14 sm:h-14 rounded-full border-2"
                              style={{
                                borderColor: mode.color,
                                animation: "remove-ping-soft 2s ease-out infinite",
                              }}
                            />
                          )}
                          <motion.div
                            className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full grid place-items-center border-2"
                            animate={{ scale: isActive ? 1.25 : 1 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                              background: isActive ? mode.color : "var(--card)",
                              borderColor: isActive ? mode.color : "rgba(27, 32, 39, 0.20)",
                              boxShadow: isActive
                                ? `0 8px 24px ${mode.color}55`
                                : "0 4px 12px rgba(27, 32, 39, 0.08)",
                            }}
                          >
                            <Icon
                              size={16}
                              color={isActive ? "var(--cream)" : "var(--cocoa)"}
                              strokeWidth={1.75}
                            />
                          </motion.div>
                          <span
                            className="absolute top-full mt-2 hidden sm:inline font-mono-display text-[10px] tracking-widest uppercase whitespace-nowrap transition-opacity duration-300"
                            style={{
                              color: "var(--cocoa)",
                              opacity: isActive ? 1 : 0.5,
                            }}
                          >
                            {mode.title}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right side — active mode detail */}
            <div className="relative flex items-center px-0 sm:px-4 lg:px-12 py-4 lg:py-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-xl"
                >
                  <span className="remove-tag" style={{ background: "rgba(107, 143, 113, 0.08)", color: "var(--coral)" }}>
                    <Activity size={11} strokeWidth={2.5} />
                    Mode {String(activeMode.id).padStart(2, '0')} of {MODES.length}
                  </span>

                  <h2
                    className="font-display text-4xl sm:text-5xl md:text-6xl mt-6 leading-[1.05] tracking-tight"
                    style={{ color: "var(--cocoa)" }}
                  >
                    {activeMode.title}
                  </h2>

                  <p className="font-display italic text-lg sm:text-xl md:text-2xl mt-3" style={{ color: activeMode.color }}>
                    {activeMode.tagline}
                  </p>

                  <p className="mt-6 text-base lg:text-lg leading-relaxed" style={{ color: "var(--cocoa)", opacity: 0.85 }}>
                    {activeMode.content}
                  </p>

                  <div className="mt-8 max-w-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono-display text-[10px] tracking-widest uppercase" style={{ color: "var(--cocoa)", opacity: 0.6 }}>
                        Session weight
                      </span>
                      <span className="font-mono-display text-xs" style={{ color: activeMode.color }}>
                        {activeMode.energy}%
                      </span>
                    </div>
                    <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(27, 32, 39, 0.10)" }}>
                      <motion.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${activeMode.energy}%` }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        style={{ background: `linear-gradient(90deg, ${activeMode.color}, var(--sage))` }}
                      />
                    </div>
                  </div>

                  <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3">
                    <span className="font-mono-display text-[10px] tracking-widest uppercase" style={{ color: "var(--cocoa)", opacity: 0.5 }}>
                      Tap a node · or wait ·
                    </span>
                    <div className="flex gap-1.5">
                      {MODES.map((m) => (
                        <button
                          key={m.id}
                          onClick={() => handleNodeClick(m.id)}
                          className="w-2 h-2 rounded-full transition-all duration-300"
                          style={{
                            background: m.id === activeId ? m.color : "rgba(27, 32, 39, 0.20)",
                            transform: m.id === activeId ? "scale(1.4)" : "scale(1)",
                          }}
                          aria-label={`Show ${m.title} mode`}
                          data-cursor="hover"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* ---------- B. Safety Architecture ---------- */}
          <div className="px-8 md:px-16 lg:px-24 py-20" style={{ background: "var(--clay)" }}>
            <div className="max-w-7xl mx-auto">
              <div className="mb-14 max-w-2xl">
                <span className="remove-tag">
                  <ShieldCheck size={11} strokeWidth={2.5} />
                  Safety architecture
                </span>
                <h3 className="font-display text-4xl md:text-5xl mt-6 leading-tight" style={{ color: "var(--cocoa)" }}>
                  Three layers of <br />
                  <em className="italic" style={{ color: "var(--coral)" }}>fail-safe protection.</em>
                </h3>
                <p className="mt-5 text-lg leading-relaxed" style={{ color: "var(--cocoa)", opacity: 0.78 }}>
                  A rehabilitation device that delivers torque to a recovering joint must fail safe in
                  every mode. RehabAssist-ESP32 enforces safety in firmware, in hardware, and in the
                  prescription itself — each layer independent of the others.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    num: "L1",
                    title: "Hardware current limit",
                    body: "A discrete analog comparator trips the motor driver if phase current exceeds 18 A, regardless of firmware state. Response time: under 80 µs. Once tripped, the motor coasts to a stop and the device requires a physical power cycle.",
                    icon: Gauge,
                  },
                  {
                    num: "L2",
                    title: "Firmware torque cap",
                    body: "Every control cycle, the ESP32 clamps commanded torque against the therapist-set pain limit and the patient’s calibrated range. If IMU jerk exceeds 2.5 m/s³, the device enters soft-stop and pauses the session.",
                    icon: AlertTriangle,
                  },
                  {
                    num: "L3",
                    title: "Prescription signature",
                    body: "The prescription file is ECDSA-signed by the therapist. Firmware refuses to execute any unsigned or tampered prescription. A patient cannot accidentally increase their own range or rep count.",
                    icon: Lock,
                  },
                ].map((s, i) => (
                  <motion.div
                    key={s.num}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4 p-6 rounded-2xl"
                    style={{
                      background: "rgba(255, 255, 255, 0.65)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid place-items-center w-10 h-10 rounded-full" style={{ background: "var(--cocoa)", color: "var(--cream)" }}>
                        <s.icon size={16} strokeWidth={2} />
                      </span>
                      <span className="font-mono-display text-xs tracking-widest uppercase" style={{ color: "var(--coral)" }}>
                        {s.num}
                      </span>
                    </div>
                    <h4 className="font-display text-2xl leading-tight" style={{ color: "var(--cocoa)" }}>
                      {s.title}
                    </h4>
                    <p className="leading-relaxed text-sm" style={{ color: "var(--cocoa)", opacity: 0.78 }}>
                      {s.body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* ---------- C. BLE Ecosystem ---------- */}
          <div className="px-8 md:px-16 lg:px-24 py-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="remove-tag">
                  <Bluetooth size={11} strokeWidth={2.5} />
                  BLE ecosystem
                </span>
                <h3 className="font-display text-4xl md:text-5xl mt-6 leading-tight" style={{ color: "var(--cocoa)" }}>
                  The device talks. <br />
                  <em className="italic" style={{ color: "var(--coral)" }}>The clinic listens.</em>
                </h3>
                <p className="mt-5 text-lg leading-relaxed" style={{ color: "var(--cocoa)", opacity: 0.82 }}>
                  RehabAssist-ESP32 speaks two protocols. BLE 5.0 to the patient’s phone for low-latency
                  live feedback and session state. Wi-Fi to the cloud for encrypted, signed session logs
                  forwarded to the therapist dashboard. The split keeps the patient loop responsive and
                  the clinical loop auditable.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    { label: "BLE 5.0 — phone ↔ device", value: "8 ms latency, 30 m range, GATT profile custom" },
                    { label: "Wi-Fi — device ↔ cloud", value: "TLS 1.3, JSON envelopes, 256-bit at-rest" },
                    { label: "Therapist portal", value: "Web dashboard, weekly trend review, prescription push" },
                    { label: "Firmware OTA", value: "Signed bundles, staged rollout, automatic rollback on fault" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-start gap-4 pb-4 border-b" style={{ borderColor: "var(--border)" }}>
                      <Radio size={16} strokeWidth={2} style={{ color: "var(--coral)", marginTop: 4 }} />
                      <div>
                        <div className="font-mono-display text-[10px] tracking-widest uppercase" style={{ color: "var(--cocoa)", opacity: 0.6 }}>
                          {row.label}
                        </div>
                        <div className="font-display text-base mt-1" style={{ color: "var(--cocoa)" }}>
                          {row.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* BLE connection diagram */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-square rounded-3xl p-8"
                style={{
                  background: "var(--cocoa)",
                  boxShadow: "0 24px 60px rgba(27, 32, 39, 0.20)",
                }}
              >
                <div className="absolute inset-0 rounded-3xl overflow-hidden">
                  {/* Animated connection lines (CSS) */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="50" y1="20" x2="20" y2="55" stroke="var(--coral)" strokeWidth="0.3" strokeDasharray="1 1.5" opacity="0.7">
                      <animate attributeName="stroke-dashoffset" from="0" to="-5" dur="2s" repeatCount="indefinite" />
                    </line>
                    <line x1="50" y1="20" x2="80" y2="55" stroke="var(--sage)" strokeWidth="0.3" strokeDasharray="1 1.5" opacity="0.7">
                      <animate attributeName="stroke-dashoffset" from="0" to="-5" dur="2.5s" repeatCount="indefinite" />
                    </line>
                    <line x1="20" y1="55" x2="80" y2="55" stroke="var(--marigold)" strokeWidth="0.2" strokeDasharray="0.5 1" opacity="0.5" />
                  </svg>
                </div>

                {/* Nodes */}
                <div className="relative h-full flex flex-col items-center justify-between py-8">
                  <div className="text-center">
                    <div className="grid place-items-center w-16 h-16 mx-auto rounded-full" style={{ background: "var(--coral)" }}>
                      <Cpu size={24} color="var(--cream)" strokeWidth={1.8} />
                    </div>
                    <p className="font-mono-display text-[10px] tracking-widest uppercase mt-3" style={{ color: "var(--cream)", opacity: 0.85 }}>
                      RehabAssist-ESP32
                    </p>
                  </div>

                  <div className="w-full flex justify-between px-6">
                    <div className="text-center">
                      <div className="grid place-items-center w-12 h-12 mx-auto rounded-full" style={{ background: "var(--sage)" }}>
                        <Bluetooth size={18} color="var(--cocoa)" strokeWidth={2} />
                      </div>
                      <p className="font-mono-display text-[9px] tracking-widest uppercase mt-2" style={{ color: "var(--cream)", opacity: 0.75 }}>
                        Patient phone
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="grid place-items-center w-12 h-12 mx-auto rounded-full" style={{ background: "var(--marigold)" }}>
                        <Radio size={18} color="var(--cocoa)" strokeWidth={2} />
                      </div>
                      <p className="font-mono-display text-[9px] tracking-widest uppercase mt-2" style={{ color: "var(--cream)", opacity: 0.75 }}>
                        Cloud + clinic
                      </p>
                    </div>
                  </div>

                  <div className="text-center max-w-xs">
                    <p className="font-display italic text-base" style={{ color: "var(--cream)", opacity: 0.85 }}>
                      “Two channels, one closed loop — patient-side latency, clinic-side audit.”
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* ---------- D. Pain Detection AI Roadmap ---------- */}
          <div className="px-8 md:px-16 lg:px-24 py-20" style={{ background: "var(--clay)" }}>
            <div className="max-w-7xl mx-auto">
              <div className="mb-14 max-w-2xl">
                <span className="remove-tag">
                  <BrainCircuit size={11} strokeWidth={2.5} />
                  Pain-detection AI roadmap
                </span>
                <h3 className="font-display text-4xl md:text-5xl mt-6 leading-tight" style={{ color: "var(--cocoa)" }}>
                  Teaching the device <br />
                  <em className="italic" style={{ color: "var(--coral)" }}>to read discomfort.</em>
                </h3>
                <p className="mt-5 text-lg leading-relaxed" style={{ color: "var(--cocoa)", opacity: 0.78 }}>
                  Pain is the single hardest signal to capture in rehabilitation. Patients under-report;
                  clinicians under-observe. RehabAssist-ESP32 is AI-ready: the ESP32-S3 already runs a
                  tiny inference stub today, and the platform is designed to receive increasingly capable
                  on-device pain-detection models over the next eighteen months.
                </p>
              </div>

              <div className="relative">
                {/* Timeline rail */}
                <div className="absolute left-0 right-0 top-7 h-px hidden md:block" style={{ background: "var(--border)" }} />

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                  {[
                    {
                      phase: "Q1 · Now",
                      status: "Shipping",
                      title: "Rule-based guardrails",
                      body: "Firmware-side rules: jerk threshold, calibrated pain ROM, manual pain button. The patient can always override-stop the session with a single press.",
                      active: true,
                    },
                    {
                      phase: "Q3 · 2026",
                      status: "In pilot",
                      title: "TinyML on ESP32-S3",
                      body: "A 24 kB TensorFlow Lite Micro model runs on Core 1, inferring pain likelihood from IMU micro-patterns. Inference latency: 18 ms. False-positive target: < 8%.",
                      active: false,
                    },
                    {
                      phase: "Q1 · 2027",
                      status: "Planned",
                      title: "Federated learning",
                      body: "Clinics opt-in to a federated training loop. Patient data never leaves the device; only model gradients are exchanged. Therapists validate model updates before rollout.",
                      active: false,
                    },
                    {
                      phase: "Q4 · 2027",
                      status: "Research",
                      title: "Multimodal fusion",
                      body: "Combine kinematics with optional sEMG surface electrodes and patient-reported outcomes. Goal: per-patient personalized pain model, retrained weekly.",
                      active: false,
                    },
                  ].map((p, i) => (
                    <motion.div
                      key={p.phase}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      className="relative space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="grid place-items-center w-14 h-14 rounded-full text-[10px] font-mono-display tracking-widest"
                          style={{
                            background: p.active ? "var(--coral)" : "var(--card)",
                            color: p.active ? "var(--cream)" : "var(--cocoa)",
                            border: p.active ? "none" : "1.5px solid var(--border)",
                          }}
                        >
                          {i + 1}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 pt-1">
                        <span className="font-mono-display text-[10px] tracking-widest uppercase" style={{ color: "var(--coral)" }}>
                          {p.phase}
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-full font-mono-display text-[9px] tracking-widest uppercase"
                          style={{
                            background: p.active ? "rgba(107, 143, 113, 0.15)" : "transparent",
                            color: p.active ? "var(--coral)" : "var(--marigold)",
                            border: p.active ? "1px solid rgba(107, 143, 113, 0.35)" : "1px solid var(--border)",
                          }}
                        >
                          {p.status}
                        </span>
                      </div>
                      <h4 className="font-display text-xl leading-tight" style={{ color: "var(--cocoa)" }}>
                        {p.title}
                      </h4>
                      <p className="leading-relaxed text-sm" style={{ color: "var(--cocoa)", opacity: 0.78 }}>
                        {p.body}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ---------- E. Technical Highlights ---------- */}
          <div className="px-8 md:px-16 lg:px-24 py-20">
            <div className="max-w-7xl mx-auto">
              <div className="mb-14 max-w-2xl">
                <span className="remove-tag">
                  <Cpu size={11} strokeWidth={2.5} />
                  Technical highlights
                </span>
                <h3 className="font-display text-4xl md:text-5xl mt-6 leading-tight" style={{ color: "var(--cocoa)" }}>
                  Built on open hardware, <br />
                  <em className="italic" style={{ color: "var(--coral)" }}>signed by clinicians.</em>
                </h3>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  { k: "MCU", v: "ESP32-S3 · dual-core 240 MHz" },
                  { k: "IMU", v: "BMI270 + BMM150 · 200 Hz" },
                  { k: "Motor", v: "BLDC · 12 N·m peak · 1:50 harmonic" },
                  { k: "Battery", v: "2,200 mAh · 4 h active · USB-C PD" },
                  { k: "Connectivity", v: "BLE 5.0 · Wi-Fi 4 · OTA" },
                  { k: "Storage", v: "16 MB flash · signed prescription log" },
                  { k: "Safety", v: "Hardware OCP · firmware torque cap · ECDSA" },
                  { k: "Compliance", v: "IEC 62304 · ISO 13462-ready path" },
                  { k: "Weight", v: "386 g · shoulder-mounted" },
                  { k: "Materials", v: "Anodized AL · medical-grade TPU strap" },
                  { k: "Latency", v: "1 kHz control loop · 8 ms BLE" },
                  { k: "Firmware", v: "Open-source · Apache 2.0" },
                ].map((row, i) => (
                  <motion.div
                    key={row.k}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (i % 4) * 0.06, duration: 0.6 }}
                    className="p-5 rounded-xl"
                    style={{
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <div className="font-mono-display text-[10px] tracking-widest uppercase" style={{ color: "var(--coral)" }}>
                      {row.k}
                    </div>
                    <div className="font-display text-sm mt-1.5 leading-snug" style={{ color: "var(--cocoa)" }}>
                      {row.v}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
