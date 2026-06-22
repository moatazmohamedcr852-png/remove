'use client'

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ArrowRight,
  Beaker,
  Building2,
  Boxes,
  Truck,
  ShieldCheck,
  HelpCircle,
  Plus,
  Minus,
  Stethoscope,
} from "lucide-react";
import MagneticButton from "./MagneticButton";

interface BuyProps {
  active: boolean;
  onContact: () => void;
}

const PLANS = [
  {
    id: "pilot",
    name: "Clinic Pilot",
    tagline: "Single department · 5 devices",
    price: "On request",
    currency: "",
    color: "var(--coral)",
    bg: "var(--card)",
    fg: "var(--cocoa)",
    features: [
      "5 RehabAssist-ESP32 units",
      "Therapist portal — 6 seats",
      "On-site 2-day clinical training",
      "Firmware OTA channel — signed",
      "Pilot run for 12 weeks",
      "Direct engineering support line",
    ],
    cta: "Request a pilot quote",
    featured: false,
  },
  {
    id: "department",
    name: "Department License",
    tagline: "Most chosen · 25+ devices",
    price: "On request",
    currency: "",
    color: "var(--coral)",
    bg: "var(--cocoa)",
    fg: "var(--cream)",
    features: [
      "25+ RehabAssist-ESP32 units",
      "Therapist portal — unlimited seats",
      "Quarterly clinical training cohort",
      "Pain-detection AI pilot access",
      "Custom prescription templates",
      "IEC 62304 documentation pack",
      "Dedicated clinical liaison",
    ],
    cta: "Talk to clinical team",
    featured: true,
  },
  {
    id: "research",
    name: "Research Grant",
    tagline: "Universities & rehab labs",
    price: "On request",
    currency: "",
    color: "var(--rust)",
    bg: "var(--card)",
    fg: "var(--cocoa)",
    features: [
      "10 RehabAssist-ESP32 dev kits",
      "Open-source firmware (Apache 2.0)",
      "Raw kinematic log access (signed JSON)",
      "Custom BLE GATT profile support",
      "Co-authorship on shared datasets",
      "Annual research symposium seat",
    ],
    cta: "Apply for research access",
    featured: false,
  },
];

const FAQS = [
  {
    q: "Is Re-Move a certified medical device?",
    a: "Re-Move is currently in clinical pilot at four EU sites. We are pursuing IEC 62304 software lifecycle compliance and ISO 13462 readiness, with full CE-marking under MDR expected in Q2 2027. Pilot deployments operate under ethics-committee-approved study protocols.",
  },
  {
    q: "What happens if the patient experiences pain during a session?",
    a: "Three independent layers protect the patient. A calibrated pain range caps every movement in firmware. A jerk threshold (2.5 m/s³) triggers an immediate soft-stop. The patient can always override-stop the session with a single press of the physical button on the device.",
  },
  {
    q: "Can the therapist adjust the prescription remotely?",
    a: "Yes. The therapist portal pushes signed prescription updates over Wi-Fi. The device refuses any unsigned or tampered prescription — so a patient cannot accidentally exceed their prescribed range, and a clinician cannot accidentally overwrite another clinician’s prescription without proper authentication.",
  },
  {
    q: "What data leaves the patient’s home?",
    a: "Only signed JSON session envelopes: timestamped joint angles, completion rate, pain flags, and assist ratio. Raw IMU streams are kept on-device for the pain-detection model. All data is TLS 1.3 in transit and 256-bit encrypted at rest. No raw biometric data ever leaves the EU.",
  },
  {
    q: "How long does the battery last?",
    a: "Approximately 4 hours of active session time, or 7 days of standby, on a 2,200 mAh pack. USB-C PD charges to 80% in 35 minutes. The therapist portal shows battery state per device, so clinic staff can swap or charge units overnight.",
  },
  {
    q: "Is the firmware open-source?",
    a: "Yes — the core firmware is Apache 2.0 and available in our public repository. Clinical prescription signing, the OTA channel, and the therapist portal are licensed separately under the Department License. Research Grant kits ship with the full open-source stack plus hooks for custom models.",
  },
  {
    q: "How does the pain-detection AI roadmap actually work?",
    a: "Today, rule-based guardrails (jerk threshold, calibrated ROM, manual pain button) ship in firmware. In Q3 2026 a 24 kB TensorFlow Lite Micro model will ship as an OTA update, inferring pain likelihood from IMU micro-patterns. In 2027 we will introduce federated learning so clinics can opt-in to model improvement without patient data ever leaving the device.",
  },
  {
    q: "Can Re-Move be used on lower-limb recovery?",
    a: "The current Rev C hardware is shoulder-and-elbow only. The mechanical architecture is modular by design — a lower-limb variant is on the 2027 research roadmap. Research Grant partners are welcome to collaborate on the lower-limb exploratory track.",
  },
];

export default function Buy({ active, onContact }: BuyProps) {
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      className="remove-panel"
      aria-label="Request a demo and frequently asked questions"
      style={{
        background:
          "radial-gradient(ellipse 90% 80% at 50% 0%, rgba(107, 143, 113, 0.08), transparent 60%), var(--background)",
      }}
    >
      <div className="absolute inset-0 remove-inner-scroll">
        <div className="min-h-full flex flex-col px-5 sm:px-8 md:px-12 lg:px-20 py-24 lg:py-24">

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <span className="remove-tag">
              <Beaker size={11} strokeWidth={2.5} />
              Pilot · Department · Research
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl mt-6 leading-[1.05] tracking-tight" style={{ color: "var(--cocoa)" }}>
              Three pathways <br />
              <em className="italic" style={{ color: "var(--coral)" }}>to bring Re-Move in.</em>
            </h2>
            <p className="mt-6 text-base sm:text-lg md:text-xl leading-relaxed" style={{ color: "var(--cocoa)", opacity: 0.78 }}>
              Re-Move is currently deployed in clinical pilots across four EU rehabilitation centres.
              Pick the pathway that fits your team — every pathway includes the device, the portal,
              and direct access to our clinical and engineering team.
            </p>
          </div>

          {/* Pricing cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto w-full">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHoveredPlan(plan.id)}
                onMouseLeave={() => setHoveredPlan(null)}
                className={`relative rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ${
                  plan.featured ? "lg:scale-105 lg:-my-2" : ""
                }`}
                style={{
                  background: plan.bg,
                  color: plan.fg,
                  boxShadow: hoveredPlan === plan.id
                    ? plan.featured
                      ? "0 30px 80px rgba(107, 143, 113, 0.30)"
                      : "0 24px 60px rgba(27, 32, 39, 0.16)"
                    : plan.featured
                      ? "0 20px 50px rgba(107, 143, 113, 0.22)"
                      : "0 8px 24px rgba(27, 32, 39, 0.08)",
                  border: plan.featured ? `1px solid ${plan.color}` : "1px solid var(--border)",
                }}
                data-cursor="hover"
              >
                {plan.featured && (
                  <div
                    className="absolute top-0 left-0 right-0 h-1.5"
                    style={{ background: `linear-gradient(90deg, ${plan.color}, var(--sage))` }}
                  />
                )}

                <div className="p-6 sm:p-7 md:p-9 flex flex-col h-full min-h-[31rem] md:min-h-[34rem]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span
                      className="font-mono-display text-[10px] tracking-widest uppercase flex items-center gap-2"
                      style={{ color: plan.color }}
                    >
                      {plan.id === "pilot" && <Building2 size={11} strokeWidth={2.4} />}
                      {plan.id === "department" && <Stethoscope size={11} strokeWidth={2.4} />}
                      {plan.id === "research" && <Boxes size={11} strokeWidth={2.4} />}
                      {plan.tagline}
                    </span>
                    {plan.featured && (
                      <span
                        className="px-2.5 py-1 rounded-full text-[10px] font-mono-display tracking-widest uppercase"
                        style={{ background: plan.color, color: plan.bg }}
                      >
                        Most chosen
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-3xl md:text-4xl mt-2" style={{ color: plan.fg }}>
                    {plan.name}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="font-mono-display text-base" style={{ opacity: 0.6 }}>
                      {plan.currency}
                    </span>
                    <span className="font-display text-3xl md:text-4xl break-words" style={{ color: plan.color, fontWeight: 600 }}>
                      {plan.price}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-3 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span
                          className="mt-0.5 grid place-items-center w-5 h-5 rounded-full flex-shrink-0"
                          style={{
                            background: plan.featured ? "rgba(107, 143, 113, 0.25)" : "rgba(107, 143, 113, 0.12)",
                          }}
                        >
                          <Check size={12} strokeWidth={3} style={{ color: plan.color }} />
                        </span>
                        <span style={{ opacity: 0.9 }}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <MagneticButton distance={0.2} className="mt-7 w-full">
                    <button
                      onClick={onContact}
                      className="w-full px-6 py-3.5 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                      style={{
                        background: plan.featured ? plan.color : "transparent",
                        color: plan.featured ? plan.bg : plan.fg,
                        border: plan.featured ? "none" : `1.5px solid ${plan.fg}`,
                      }}
                      data-cursor="hover"
                    >
                      {plan.cta}
                      <ArrowRight size={16} strokeWidth={2.4} />
                    </button>
                  </MagneticButton>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust strip */}
          <div className="mt-16 lg:mt-20 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Truck, title: "White-glove deployment", body: "We ship, install, pair, and train. Your team starts the first session on day one — no IT lift on your side." },
              { icon: ShieldCheck, title: "Clinical safety reviewed", body: "Every pilot is reviewed by our clinical advisory board. Firmware ships signed; prescriptions ship signed; data ships encrypted." },
              { icon: Beaker, title: "Open research track", body: "Apache 2.0 firmware, signed JSON logs, and co-authorship on shared datasets — research partners get full access to the platform." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.7 }}
                className="flex items-start gap-4 p-5 rounded-2xl"
                style={{ background: "var(--clay)", border: "1px solid var(--border)" }}
              >
                <span
                  className="grid place-items-center w-10 h-10 rounded-full flex-shrink-0"
                  style={{ background: "var(--cocoa)", color: "var(--cream)" }}
                >
                  <item.icon size={16} strokeWidth={2} />
                </span>
                <div>
                  <h4 className="font-display text-base font-semibold" style={{ color: "var(--cocoa)" }}>
                    {item.title}
                  </h4>
                  <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--cocoa)", opacity: 0.7 }}>
                    {item.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ---------- FAQ ---------- */}
          <div className="mt-20 md:mt-24 max-w-4xl mx-auto w-full">
            <div className="text-center mb-12">
              <span className="remove-tag">
                <HelpCircle size={11} strokeWidth={2.5} />
                Frequently asked
              </span>
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl mt-6 leading-tight" style={{ color: "var(--cocoa)" }}>
                The questions <br />
                <em className="italic" style={{ color: "var(--coral)" }}>we hear most.</em>
              </h3>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.5 }}
                    className="rounded-2xl overflow-hidden transition-colors"
                    style={{
                      background: isOpen ? "var(--card)" : "transparent",
                      border: `1px solid ${isOpen ? "var(--coral)" : "var(--border)"}`,
                    }}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left gap-4"
                      data-cursor="hover"
                      aria-expanded={isOpen}
                    >
                      <span className="font-display text-lg md:text-xl" style={{ color: "var(--cocoa)" }}>
                        {faq.q}
                      </span>
                      <span
                        className="grid place-items-center w-8 h-8 rounded-full flex-shrink-0 transition-colors"
                        style={{
                          background: isOpen ? "var(--coral)" : "transparent",
                          color: isOpen ? "var(--cream)" : "var(--cocoa)",
                          border: `1.5px solid ${isOpen ? "var(--coral)" : "var(--cocoa)"}`,
                        }}
                      >
                        {isOpen ? <Minus size={14} strokeWidth={2.5} /> : <Plus size={14} strokeWidth={2.5} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-base leading-relaxed" style={{ color: "var(--cocoa)", opacity: 0.78 }}>
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Footer CTA */}
          <div className="mt-20 text-center">
            <p className="font-display italic text-xl" style={{ color: "var(--cocoa)", opacity: 0.7 }}>
              Not sure which pathway fits your team?
            </p>
            <button
              onClick={onContact}
              className="mt-3 inline-flex items-center gap-2 font-mono-display text-xs tracking-widest uppercase underline-offset-4 hover:underline transition-all"
              style={{ color: "var(--coral)" }}
              data-cursor="hover"
            >
              Talk to the clinical team
              <ArrowRight size={12} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
