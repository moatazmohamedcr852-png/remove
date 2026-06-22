'use client'

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Quote, Star, ArrowLeftRight, Stethoscope, HeartHandshake, Home, Activity } from "lucide-react";

interface CommentsProps {
  active: boolean;
}

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  location: string;
  rating: number;
  img: string;
  accent: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      "I sent a patient home with Re-Move after a rotator-cuff repair. Six weeks later, her return ROM was 96% of the unaffected side — the best outcome I have seen in three years. The weekly trend logs let me adjust her prescription twice without bringing her back to the clinic.",
    author: "Dr. Lina Haddad",
    role: "Shoulder & elbow surgeon",
    location: "Charité, Berlin",
    rating: 5,
    img: "/re-move/img-7.png",
    accent: "var(--coral)",
  },
  {
    id: 2,
    quote:
      "After my stroke I was given a sheet of paper and told to do these exercises twice a day. I did them maybe once. With Re-Move, the device moves with me. I do them every morning now — because I can feel it helping, not just instructing.",
    author: "Marcus Bauer",
    role: "Post-stroke patient, 64",
    location: "Vienna",
    rating: 5,
    img: "/re-move/img-2.png",
    accent: "var(--rust)",
  },
  {
    id: 3,
    quote:
      "The pain-limit calibration is the feature I did not know I needed. I set the threshold per patient, and the device refuses to push past it. I have not had a single session-triggered flare-up since we deployed the pilot.",
    author: "Sofía Marín",
    role: "Senior physiotherapist",
    location: "Hospital Vall d'Hebron, Barcelona",
    rating: 5,
    img: "/re-move/img-5.png",
    accent: "var(--sage)",
  },
  {
    id: 4,
    quote:
      "I am the daughter, and I am the caregiver. Re-Move means I can see, on my phone, that my mother actually did her exercises today. It removed the daily argument. It gave us back our relationship.",
    author: "Yuki Tanaka",
    role: "Family caregiver",
    location: "Kyoto",
    rating: 5,
    img: "/re-move/img-9.png",
    accent: "var(--marigold)",
  },
  {
    id: 5,
    quote:
      "From a research perspective, the signed JSON session logs are a goldmine. We are running a 40-patient study on home-exercise compliance right now, and Re-Move is the first device that gave us ground-truth kinematic data without a clinic visit.",
    author: "Dr. Aaliyah Brennan",
    role: "Rehabilitation robotics researcher",
    location: "Trinity College Dublin",
    rating: 5,
    img: "/re-move/img-4.png",
    accent: "var(--coral)",
  },
];

export default function Comments({ active }: CommentsProps) {
  const [order, setOrder] = useState<number[]>([0, 1, 2, 3, 4]);
  const [dragStart, setDragStart] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const shuffle = () => {
    setOrder((prev) => {
      const next = [...prev];
      const first = next.shift();
      if (first !== undefined) next.push(first);
      return next;
    });
  };

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      shuffle();
    }, 7000);
    return () => clearInterval(interval);
  }, [active]);

  const handleDragEnd = (e: React.PointerEvent) => {
    if (dragStart === null) return;
    const delta = e.clientX - dragStart;
    if (Math.abs(delta) > 80) {
      shuffle();
    }
    setDragStart(null);
  };

  return (
    <section
      className="remove-panel"
      aria-label="Testimonials and use cases"
      style={{
        background:
          "radial-gradient(ellipse 80% 80% at 50% 100%, rgba(107, 143, 113, 0.08), transparent 60%), var(--background)",
      }}
    >
      <div className="absolute inset-0 remove-inner-scroll">
        <div className="min-h-full flex flex-col px-5 sm:px-8 md:px-16 lg:px-24 py-24 lg:py-24">

          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div className="max-w-2xl">
              <span className="remove-tag">
                <Star size={11} strokeWidth={2.5} fill="currentColor" />
                From the first clinical pilot
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-7xl mt-6 leading-[1.05] tracking-tight" style={{ color: "var(--cocoa)" }}>
                What clinicians, <br />
                <em className="italic" style={{ color: "var(--coral)" }}>patients, and families say.</em>
              </h2>
            </div>
            <div className="flex items-center gap-3 self-start lg:self-end">
              <button
                onClick={shuffle}
                className="remove-btn-ghost text-sm"
                data-cursor="hover"
              >
                <ArrowLeftRight size={14} strokeWidth={2} />
                Shuffle voices
              </button>
            </div>
          </div>

          {/* Testimonial card deck */}
          <div
            ref={containerRef}
            className="relative grid place-items-center min-h-[36rem] sm:min-h-[34rem] mb-16 sm:mb-20 overflow-hidden"
            onPointerDown={(e) => setDragStart(e.clientX)}
            onPointerUp={handleDragEnd}
            onPointerCancel={() => setDragStart(null)}
          >
            <div className="relative w-full max-w-[19rem] h-[33rem] sm:max-w-[22rem] sm:h-[31rem] md:max-w-[24rem] md:h-[32rem]">
              {order.map((testimonialIndex, position) => {
                const t = TESTIMONIALS[testimonialIndex];
                const isFront = position === 0;
                const isMiddle = position === 1;
                const isBack = position === 2;
                const isHidden = position > 2;

                if (isHidden) return null;

                const zIndex = isFront ? 30 : isMiddle ? 20 : 10;
                const rotate = isFront ? -4 : isMiddle ? 0 : 4;
                const x = isFront ? "0%" : isMiddle ? "8%" : "16%";
                const scale = isFront ? 1 : isMiddle ? 0.96 : 0.92;
                const opacity = isFront ? 1 : isMiddle ? 0.85 : 0.7;

                return (
                  <motion.div
                    key={t.id}
                    className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl"
                    style={{ zIndex }}
                    animate={{ rotate, x, scale, opacity }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={isFront ? { y: -8 } : {}}
                  >
                    <div className="absolute inset-0">
                      <img
                        src={t.img}
                        alt=""
                        className="w-full h-full object-cover"
                        style={{
                          filter:
                            "sepia(0.18) hue-rotate(-12deg) saturate(0.82) brightness(0.92) contrast(1.05)",
                        }}
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(180deg, ${t.accent}1f 0%, rgba(27, 32, 39, 0.92) 60%, rgba(27, 32, 39, 0.98) 100%)`,
                        }}
                      />
                    </div>
                    <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: t.accent }} />
                    <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6 md:p-8 text-white">
                      <div className="flex items-start justify-between">
                        <Quote size={32} strokeWidth={1.5} style={{ color: t.accent, opacity: 0.9 }} />
                        <div className="flex gap-0.5">
                          {Array.from({ length: t.rating }).map((_, i) => (
                            <Star key={i} size={12} fill={t.accent} strokeWidth={0} style={{ opacity: 0.95 }} />
                          ))}
                        </div>
                      </div>
                      <div className="space-y-5">
                        <p className="font-display text-sm sm:text-base md:text-lg leading-snug italic" style={{ color: "white" }}>
                          “{t.quote}”
                        </p>
                        <div>
                          <p className="font-display text-base sm:text-lg font-semibold" style={{ color: t.accent }}>
                            {t.author}
                          </p>
                          <p className="font-mono-display text-[10px] tracking-widest uppercase mt-1" style={{ opacity: 0.7 }}>
                            {t.role} · {t.location}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div
              className="mt-6 flex items-center gap-2 font-mono-display text-[10px] tracking-widest uppercase"
              style={{ color: "var(--cocoa)", opacity: 0.5 }}
            >
              <ArrowLeftRight size={11} />
              Drag the card to shuffle
            </div>
          </div>

          {/* ---------- Use cases ---------- */}
          <div className="pt-12 border-t" style={{ borderColor: "var(--border)" }}>
            <div className="max-w-2xl mb-12">
              <span className="remove-tag">
                <Activity size={11} strokeWidth={2.5} />
                Where Re-Move is being used
              </span>
                <h3 className="font-display text-3xl sm:text-4xl md:text-5xl mt-6 leading-tight" style={{ color: "var(--cocoa)" }}>
                Four contexts, <br />
                <em className="italic" style={{ color: "var(--coral)" }}>one platform.</em>
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Stethoscope,
                  title: "Post-operative rehab",
                  body: "Rotator-cuff repair, total elbow arthroplasty, ACL reconstruction referral. Patients leave the hospital with Re-Move pre-paired and a signed prescription already on the device.",
                  accent: "var(--coral)",
                },
                {
                  icon: HeartHandshake,
                  title: "Stroke recovery",
                  body: "Sub-acute stroke patients with upper-limb hemiparesis. Assist mode delivers graded torque to support active range-of-motion reps, while the clinician tracks return of voluntary control week by week.",
                  accent: "var(--rust)",
                },
                {
                  icon: Home,
                  title: "Home-care pathways",
                  body: "Rural and remote patients who cannot travel to a clinic weekly. Re-Move extends the clinical reach — the therapist sees the trend, not just the in-person snapshot.",
                  accent: "var(--sage)",
                },
                {
                  icon: Activity,
                  title: "Research cohorts",
                  body: "Universities and rehab-robotics labs use the signed JSON log stream as a ground-truth kinematic dataset for studies on home-exercise compliance and adaptive assist.",
                  accent: "var(--marigold)",
                },
              ].map((u, i) => (
                <motion.div
                  key={u.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="p-6 rounded-2xl space-y-4"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <span
                    className="grid place-items-center w-11 h-11 rounded-full"
                    style={{ background: u.accent, color: "var(--cream)" }}
                  >
                    <u.icon size={18} strokeWidth={1.8} />
                  </span>
                  <h4 className="font-display text-xl leading-tight" style={{ color: "var(--cocoa)" }}>
                    {u.title}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--cocoa)", opacity: 0.75 }}>
                    {u.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Footer stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 pt-8 border-t" style={{ borderColor: "var(--border)" }}>
            {[
              { stat: "4 clinics", label: "Active pilot sites in EU" },
              { stat: "137", label: "Patients onboarded to date" },
              { stat: "94%", label: "Session completion rate" },
              { stat: "0", label: "Adverse safety events reported" },
            ].map((s) => (
              <div key={s.label} className="space-y-1">
                <div className="font-display text-3xl md:text-4xl" style={{ color: "var(--coral)", fontWeight: 600 }}>
                  {s.stat}
                </div>
                <div className="font-mono-display text-[10px] tracking-wider uppercase" style={{ color: "var(--cocoa)", opacity: 0.6 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
