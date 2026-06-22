'use client'

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Cpu, Bluetooth, Activity, ShieldCheck, ArrowRight } from "lucide-react";

interface AboutProps {
  active: boolean;
}

export default function About({ active }: AboutProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const innerScrollRef = useRef<HTMLDivElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (active && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [active]);

  const { scrollYProgress } = useScroll({
    container: innerScrollRef,
    offset: ["start start", "end end"],
  });

  const textX = useTransform(scrollYProgress, [0, 0.3], [80, 0]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section
      ref={sectionRef}
      className="remove-panel"
      aria-label="Solution overview and how it works"
    >
      <div ref={innerScrollRef} className="remove-inner-scroll">
        <div className="relative min-h-full flex flex-col">

          {/* ---------- Top — Problem Statement + Solution Overview ---------- */}
          <div className="min-h-screen flex items-center px-5 sm:px-8 md:px-16 lg:px-24 py-24 relative">
            <div
              aria-hidden
              className="absolute top-1/4 right-10 w-72 h-72 rounded-full opacity-15 blur-3xl"
              style={{ background: "radial-gradient(circle, var(--coral), transparent 70%)" }}
            />

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div style={{ x: textX, opacity: textOpacity }} className="space-y-8">
                <span className="remove-tag">
                  <span style={{ width: 6, height: 6, background: "var(--coral)", borderRadius: 999, display: "inline-block" }} />
                  Chapter 01 · Problem & Solution
                </span>

                <h2 className="font-display text-4xl sm:text-5xl md:text-7xl leading-[1.05] tracking-tight" style={{ color: "var(--cocoa)" }}>
                  Recovery stops <br />
                  when the <em className="italic" style={{ color: "var(--coral)" }}>clinic closes.</em>
                  <br />
                  We fix that.
                </h2>

                <div className="space-y-5 text-base sm:text-lg leading-relaxed" style={{ color: "var(--cocoa)", opacity: 0.85 }}>
                  <p>
                    After a stroke, surgery, or orthopedic injury, patients are sent home with a folded
                    sheet of paper describing prescribed arm exercises. Within two weeks, more than half
                    of them stop doing the exercises correctly. Compliance drops. Range of motion plateaus.
                    Therapists lose visibility. Recovery stalls.
                  </p>
                  <p>
                    <strong>Re-Move</strong> is a wearable, ESP32-class rehabilitation platform that
                    assists the patient through each prescribed shoulder and elbow movement while streaming
                    kinematic data back to the clinical team. The patient follows the movement. The device
                    guides, senses, and protects. The therapist stays in the loop — without being in the room.
                  </p>
                  <p style={{ fontStyle: "italic", color: "var(--rust)" }}>
                    It is not a fitness tracker. It is a prescribed-therapy companion, designed with clinicians.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 pt-4">
                  <Stat number="42%" label="Drop in home-exercise compliance by week 2 (Stroke journal, 2023)" />
                  <Stat number="6" label="Degrees of freedom sensed — shoulder + elbow" />
                  <Stat number="3" label="Operation modes — Record · Assist · Calibrate" />
                </div>
              </motion.div>

              <motion.div
                className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
                style={{ scale: imageScale, y: imageY, background: "var(--cocoa)" }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <video
                  ref={videoRef}
                  src="/re-move/vid-3.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster="/re-move/img-5.png"
                  onLoadedData={() => setVideoLoaded(true)}
                  className="w-full h-full object-cover"
                  style={{
                    filter:
                      "sepia(0.18) hue-rotate(-12deg) saturate(0.82) brightness(0.94) contrast(1.05)",
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 0%, transparent 55%, rgba(27, 32, 39, 0.82) 100%)",
                  }}
                />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="font-mono-display text-[10px] tracking-widest opacity-75">
                    LOOP · RehabAssist-ESP32 · Assembly view
                  </span>
                  <p className="font-display text-2xl italic mt-1">
                    “Exploded architecture — shoulder joint, elbow joint, motor unit, control PCB.”
                  </p>
                  <span className="font-mono-display text-xs opacity-75 mt-2 block">
                    — Engineering build 04 · Rev C
                  </span>
                </div>
                {!videoLoaded && (
                  <div className="absolute inset-0 grid place-items-center" style={{ background: "var(--cocoa)" }}>
                    <span className="font-mono-display text-xs tracking-widest text-white opacity-60">
                      Loading assembly loop...
                    </span>
                  </div>
                )}
              </motion.div>
            </div>
          </div>

          {/* ---------- How It Works — system architecture ---------- */}
          <div className="px-5 sm:px-8 md:px-16 lg:px-24 py-20 md:py-24" style={{ background: "var(--clay)" }}>
            <div className="max-w-7xl mx-auto">
              <div className="mb-16 max-w-2xl">
                <span className="remove-tag">
                  <Cpu size={11} strokeWidth={2.5} />
                  How it works
                </span>
                <h3 className="font-display text-3xl sm:text-4xl md:text-5xl mt-6 leading-tight" style={{ color: "var(--cocoa)" }}>
                  Four layers, <br />
                  <em className="italic" style={{ color: "var(--coral)" }}>one closed loop.</em>
                </h3>
                <p className="mt-5 text-lg leading-relaxed" style={{ color: "var(--cocoa)", opacity: 0.78 }}>
                  RehabAssist-ESP32 is built as a closed feedback loop: the patient’s arm is sensed, the
                  assist is computed, the motion is guided, and every rep is logged for the therapist.
                  Each layer is independently testable, and every layer fails safe.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  {
                    num: "01",
                    title: "Sense",
                    body: "A 9-axis IMU (BMI270 + BMM150) samples at 200 Hz per joint. Two joints — shoulder and elbow — give six degrees of freedom. Magnetic encoders on the motor shaft close the loop on actual vs. commanded position.",
                    icon: Activity,
                    color: "var(--coral)",
                  },
                  {
                    num: "02",
                    title: "Compute",
                    body: "An ESP32-S3 dual-core MCU runs the real-time control loop at 1 kHz on Core 0, while Core 1 handles BLE, logging, and the pain-detection inference stub. Firmware is OTA-updatable from the therapist portal.",
                    icon: Cpu,
                    color: "var(--rust)",
                  },
                  {
                    num: "03",
                    title: "Assist",
                    body: "A brushless DC motor with a 1:50 harmonic gearbox delivers up to 12 N·m of assistive torque at the elbow. Torque is rate-limited and hard-capped by both firmware and a hardware current limit.",
                    icon: ArrowRight,
                    color: "var(--sage)",
                  },
                  {
                    num: "04",
                    title: "Connect",
                    body: "BLE 5.0 to the patient’s phone for live feedback, and TLS-forwarded JSON over Wi-Fi to the therapist dashboard. All data is encrypted at rest. No raw biometric data ever leaves the EU.",
                    icon: Bluetooth,
                    color: "var(--marigold)",
                  },
                ].map((p, i) => (
                  <motion.div
                    key={p.num}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4 p-6 rounded-2xl"
                    style={{
                      background: "rgba(255, 255, 255, 0.55)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="grid place-items-center w-10 h-10 rounded-full"
                        style={{ background: p.color, color: "var(--cream)" }}
                      >
                        <p.icon size={16} strokeWidth={2} />
                      </span>
                      <span className="font-mono-display text-sm tracking-widest" style={{ color: p.color }}>
                        {p.num}
                      </span>
                    </div>
                    <h4 className="font-display text-2xl leading-tight" style={{ color: "var(--cocoa)" }}>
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

          {/* ---------- Patient journey — three phases ---------- */}
          <div className="px-5 sm:px-8 md:px-16 lg:px-24 py-20 md:py-24">
            <div className="max-w-7xl mx-auto">
              <div className="mb-14 max-w-2xl">
                <span className="remove-tag">
                  <ShieldCheck size={11} strokeWidth={2.5} />
                  Patient journey
                </span>
                <h3 className="font-display text-3xl sm:text-4xl md:text-5xl mt-6 leading-tight" style={{ color: "var(--cocoa)" }}>
                  From prescription <br />
                  <em className="italic" style={{ color: "var(--coral)" }}>to recovery milestone.</em>
                </h3>
              </div>

              <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Connecting line */}
                <div
                  aria-hidden
                  className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-px"
                  style={{ background: "linear-gradient(90deg, transparent, var(--marigold), transparent)" }}
                />

                {[
                  {
                    phase: "Week 0",
                    title: "Prescribed & paired",
                    body: "The therapist selects Re-Move from the prescription portal and pairs it to the patient’s phone over BLE. The prescribed exercise set — joint, range, reps, hold time — is signed and pushed to the device.",
                  },
                  {
                    phase: "Weeks 1–6",
                    title: "Daily assisted reps",
                    body: "At home, the patient straps in and starts a session. Re-Move guides each movement, assists when the patient cannot complete the rep unaided, and stops the moment pain or resistance exceeds the therapist-set threshold.",
                  },
                  {
                    phase: "Week 6 & beyond",
                    title: "Clinician review",
                    body: "Each session is logged as a signed JSON envelope: range of motion, completion rate, pain flags, and assist ratio. The therapist reviews trends weekly and adjusts the prescription remotely — no new clinic visit required.",
                  },
                ].map((p, i) => (
                  <motion.div
                    key={p.phase}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: i * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="relative space-y-4 text-center md:text-left"
                  >
                    <div className="flex items-center justify-center md:justify-start gap-3">
                      <span
                        className="grid place-items-center w-6 h-6 rounded-full text-[10px] font-mono-display tracking-widest"
                        style={{ background: "var(--cocoa)", color: "var(--cream)" }}
                      >
                        {i + 1}
                      </span>
                      <span className="font-mono-display text-xs tracking-widest uppercase" style={{ color: "var(--coral)" }}>
                        {p.phase}
                      </span>
                    </div>
                    <h4 className="font-display text-2xl leading-tight" style={{ color: "var(--cocoa)" }}>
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

          {/* ---------- Closing value statement ---------- */}
          <div className="min-h-[70vh] grid place-items-center px-5 sm:px-8 py-20 md:py-24 relative">
            <div
              aria-hidden
              className="absolute inset-0 opacity-15"
              style={{
                background: "radial-gradient(ellipse at 50% 50%, var(--coral), transparent 60%)",
              }}
            />
            <motion.blockquote
              className="relative max-w-3xl text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                className="font-display text-5xl sm:text-7xl block leading-none mb-4"
                style={{ color: "var(--coral)", opacity: 0.4 }}
              >
                "
              </span>
              <p className="font-display text-2xl sm:text-3xl md:text-4xl leading-tight italic" style={{ color: "var(--cocoa)" }}>
                We did not build another fitness wearable. We built a clinically-prescribed companion that
                turns the patient’s living room into a safe extension of the clinic — and gives the
                therapist the data they were never able to collect before.
              </p>
              <footer className="mt-8 font-mono-display text-xs tracking-widest" style={{ color: "var(--cocoa)", opacity: 0.6 }}>
                — RE-MOVE CLINICAL ADVISORY BOARD · 2026
              </footer>
            </motion.blockquote>
          </div>

        </div>
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-baseline gap-2 max-w-[14rem]">
      <span
        className="font-display text-3xl"
        style={{ color: "var(--coral)", fontWeight: 600 }}
      >
        {number}
      </span>
      <span
        className="font-mono-display text-[10px] tracking-wider uppercase leading-snug"
        style={{ color: "var(--cocoa)", opacity: 0.65 }}
      >
        {label}
      </span>
    </div>
  );
}
