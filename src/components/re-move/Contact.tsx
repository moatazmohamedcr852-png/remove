'use client'

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  Check,
  Stethoscope,
  ArrowLeft,
  Building2,
  ShieldCheck,
  Phone,
} from "lucide-react";
import MagneticButton from "./MagneticButton";

interface ContactProps {
  active: boolean;
  onBack: () => void;
}

export default function Contact({ active, onBack }: ContactProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    org: "",
    intent: "request-a-demo",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [fieldFocus, setFieldFocus] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", org: "", intent: "request-a-demo", message: "" });
    }, 4500);
  };

  const INTENTS = [
    { value: "request-a-demo", label: "Request a clinical demo" },
    { value: "pilot-deployment", label: "Discuss a pilot deployment" },
    { value: "research-partnership", label: "Research partnership" },
    { value: "press-or-other", label: "Press or other" },
  ];

  return (
    <section
      className="remove-panel"
      aria-label="Contact the Re-Move clinical team"
      style={{
        background:
          "radial-gradient(ellipse 70% 90% at 80% 50%, rgba(107, 143, 113, 0.10), transparent 60%), var(--background)",
      }}
    >
      <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-5">

        {/* Left side — greeting + clinic info */}
        <div className="lg:col-span-2 flex flex-col justify-between p-5 sm:p-8 md:p-12 lg:p-16 pt-24 sm:pt-28 lg:pt-16 relative">
          <div>
            <span className="remove-tag">
              <Stethoscope size={11} strokeWidth={2.5} fill="currentColor" />
              Talk to the clinical team
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-6 leading-[1.0] tracking-tight" style={{ color: "var(--cocoa)" }}>
              We answer <br />
              <em className="italic" style={{ color: "var(--coral)" }}>within 48 hours.</em>
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed max-w-md" style={{ color: "var(--cocoa)", opacity: 0.82 }}>
              Re-Move is built and supported by a small, multidisciplinary team — engineers, clinicians,
              and patient advocates. When you write to us, you reach a person who can answer technical,
              clinical, and procurement questions in a single thread.
            </p>
          </div>

          <div className="mt-12 space-y-5">
            <ContactRow
              icon={<Mail size={14} strokeWidth={2} />}
              label="Clinical inquiries"
              value="clinical@re-move.health"
            />
            <ContactRow
              icon={<Phone size={14} strokeWidth={2} />}
              label="Pilot office"
              value="+49 30 4504 7120"
            />
            <ContactRow
              icon={<MapPin size={14} strokeWidth={2} />}
              label="Engineering office"
              value="Charitéplatz 1, 10117 Berlin, DE"
            />
            <ContactRow
              icon={<Building2 size={14} strokeWidth={2} />}
              label="Legal & DPO"
              value="dpo@re-move.health"
            />

            <div className="flex flex-wrap items-center gap-3 pt-4">
              {[
                { label: "IEC 62304 in progress", Icon: ShieldCheck },
                { label: "GDPR compliant", Icon: Check },
              ].map(({ label, Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono-display text-[10px] tracking-widest uppercase"
                  style={{
                    background: "rgba(107, 143, 113, 0.10)",
                    color: "var(--coral)",
                    border: "1px solid rgba(107, 143, 113, 0.28)",
                  }}
                >
                  <Icon size={11} strokeWidth={2.4} />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={onBack}
            className="mt-12 inline-flex items-center gap-2 font-mono-display text-[10px] tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity"
            style={{ color: "var(--cocoa)" }}
            data-cursor="hover"
          >
            <ArrowLeft size={12} strokeWidth={2.4} />
            Back to pathways
          </button>
        </div>

        {/* Right side — form */}
        <div className="lg:col-span-3 flex items-center justify-center p-5 sm:p-8 md:p-12 lg:p-16 relative">
          <div
            aria-hidden
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] rounded-full opacity-15 blur-3xl pointer-events-none"
            style={{ background: "radial-gradient(circle, var(--coral), transparent 70%)" }}
          />

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-xl text-center py-16"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="grid place-items-center w-24 h-24 mx-auto rounded-full"
                  style={{
                    background: "linear-gradient(135deg, var(--coral), var(--rust))",
                    boxShadow: "0 16px 50px rgba(107, 143, 113, 0.35)",
                  }}
                >
                  <Check size={40} strokeWidth={3} color="var(--cream)" />
                </motion.div>
                <h3 className="font-display text-4xl md:text-5xl mt-8" style={{ color: "var(--cocoa)" }}>
                  Inquiry received.
                </h3>
                <p className="mt-4 text-lg italic font-display" style={{ color: "var(--coral)" }}>
                  A member of the clinical team will respond within 48 hours.
                </p>
                <p className="mt-6 text-sm font-mono-display tracking-wider" style={{ color: "var(--cocoa)", opacity: 0.5 }}>
                  — Re-Move Clinical Liaison Team
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-xl space-y-5 sm:space-y-6"
              >
                <FormField
                  label="Your name"
                  focus={fieldFocus === 'name'}
                  onFocus={() => setFieldFocus('name')}
                  onBlur={() => setFieldFocus(null)}
                >
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Dr. Jane Haddad"
                    className="w-full bg-transparent outline-none text-lg font-display"
                    style={{ color: "var(--cocoa)" }}
                  />
                </FormField>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    label="Email"
                    focus={fieldFocus === 'email'}
                    onFocus={() => setFieldFocus('email')}
                    onBlur={() => setFieldFocus(null)}
                  >
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="jane@clinic.org"
                      className="w-full bg-transparent outline-none text-base font-display"
                      style={{ color: "var(--cocoa)" }}
                    />
                  </FormField>

                  <FormField
                    label="Organisation"
                    focus={fieldFocus === 'org'}
                    onFocus={() => setFieldFocus('org')}
                    onBlur={() => setFieldFocus(null)}
                  >
                    <input
                      type="text"
                      value={formState.org}
                      onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                      placeholder="Charité — Universitätsklinikum"
                      className="w-full bg-transparent outline-none text-base font-display"
                      style={{ color: "var(--cocoa)" }}
                    />
                  </FormField>
                </div>

                <div className="space-y-3">
                  <label
                    className="block font-mono-display text-[10px] tracking-widest uppercase"
                    style={{ color: "var(--cocoa)", opacity: 0.6 }}
                  >
                    What are you here for?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {INTENTS.map((intent) => (
                      <button
                        key={intent.value}
                        type="button"
                        onClick={() => setFormState({ ...formState, intent: intent.value })}
                        className="px-4 py-2 rounded-full text-sm transition-all duration-300 text-center"
                        style={{
                          background: formState.intent === intent.value ? "var(--coral)" : "transparent",
                          color: formState.intent === intent.value ? "var(--cream)" : "var(--cocoa)",
                          border: `1.5px solid ${formState.intent === intent.value ? "var(--coral)" : "var(--border)"}`,
                        }}
                        data-cursor="hover"
                      >
                        {intent.label}
                      </button>
                    ))}
                  </div>
                </div>

                <FormField
                  label="Tell us about your team and use case"
                  focus={fieldFocus === 'message'}
                  onFocus={() => setFieldFocus('message')}
                  onBlur={() => setFieldFocus(null)}
                >
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Number of patients per month, current rehab pathway, what you would like to evaluate..."
                    className="w-full bg-transparent outline-none text-base leading-relaxed resize-none"
                    style={{ color: "var(--cocoa)" }}
                  />
                </FormField>

                <MagneticButton distance={0.18} className="block">
                  <button type="submit" className="remove-btn-primary w-full md:w-auto" data-cursor="hover">
                    <Send size={16} strokeWidth={2.4} />
                    Send to the clinical team
                  </button>
                </MagneticButton>

                <p className="font-mono-display text-[10px] tracking-wider uppercase opacity-55" style={{ color: "var(--cocoa)" }}>
                  No newsletter · No marketing list · Your message reaches one clinician and one engineer
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <footer
        className="absolute bottom-0 left-0 right-0 px-5 sm:px-8 md:px-12 lg:px-16 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-center text-[10px] font-mono-display tracking-widest uppercase"
        style={{
          color: "var(--cocoa)",
          opacity: 0.5,
          borderTop: "1px solid var(--border)",
          background: "rgba(255, 255, 255, 0.55)",
          backdropFilter: "blur(8px)",
        }}
      >
        <span>Re-Move · RehabAssist-ESP32 · Berlin · 2026</span>
        <span>Record · Assist · Calibrate · Therapist-in-the-loop</span>
      </footer>
    </section>
  );
}

function FormField({
  label,
  focus,
  onFocus,
  onBlur,
  children,
}: {
  label: string;
  focus: boolean;
  onFocus: () => void;
  onBlur: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label
        className="block font-mono-display text-[10px] tracking-widest uppercase transition-colors"
        style={{ color: focus ? "var(--coral)" : "var(--cocoa)", opacity: focus ? 1 : 0.6 }}
      >
        {label}
      </label>
      <div
        onFocus={onFocus}
        onBlur={onBlur}
        className="relative rounded-2xl px-5 py-4 transition-all duration-300"
        style={{
          background: "rgba(255, 255, 255, 0.65)",
          border: `1.5px solid ${focus ? "var(--coral)" : "var(--border)"}`,
          boxShadow: focus ? "0 8px 24px rgba(107, 143, 113, 0.12)" : "none",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 min-w-0">
      <span
        className="grid place-items-center w-9 h-9 rounded-full flex-shrink-0"
        style={{ background: "var(--cocoa)", color: "var(--cream)" }}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <div className="font-mono-display text-[10px] tracking-widest uppercase" style={{ color: "var(--cocoa)", opacity: 0.5 }}>
          {label}
        </div>
        <div className="font-display text-base break-words" style={{ color: "var(--cocoa)" }}>
          {value}
        </div>
      </div>
    </div>
  );
}
