"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/* ── Float Input ─── */
function CyberInput({
  id, label, type = "text", isTextarea = false,
}: { id: string; label: string; type?: string; isTextarea?: boolean }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const active = focused || value.length > 0;

  return (
    <div className="relative">
      <label
        htmlFor={id}
        style={{
          position: "absolute",
          left: "1rem",
          top: active ? "0.35rem" : isTextarea ? "1rem" : "50%",
          transform: active ? "none" : isTextarea ? "none" : "translateY(-50%)",
          fontSize: active ? "0.58rem" : "0.82rem",
          color: focused ? "#00F5FF" : "var(--text-dim)",
          fontFamily: "var(--font-mono)",
          letterSpacing: active ? "0.15em" : "0.05em",
          textTransform: active ? "uppercase" : "none",
          transition: "all 0.2s ease",
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        {label}
      </label>
      {isTextarea ? (
        <textarea
          id={id}
          rows={5}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            background: "rgba(0,245,255,0.03)",
            border: `1px solid ${focused ? "rgba(0,245,255,0.5)" : "rgba(0,245,255,0.12)"}`,
            borderRadius: 8,
            padding: "1.4rem 1rem 0.6rem",
            color: "#E8F4FF",
            fontSize: "0.875rem",
            fontFamily: "var(--font-body)",
            outline: "none",
            resize: "none",
            transition: "all 0.25s ease",
            boxShadow: focused ? "0 0 0 2px rgba(0,245,255,0.1), 0 0 20px rgba(0,245,255,0.08)" : "none",
          }}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            background: "rgba(0,245,255,0.03)",
            border: `1px solid ${focused ? "rgba(0,245,255,0.5)" : "rgba(0,245,255,0.12)"}`,
            borderRadius: 8,
            padding: "1.4rem 1rem 0.5rem",
            color: "#E8F4FF",
            fontSize: "0.875rem",
            fontFamily: "var(--font-body)",
            outline: "none",
            transition: "all 0.25s ease",
            boxShadow: focused ? "0 0 0 2px rgba(0,245,255,0.1), 0 0 20px rgba(0,245,255,0.08)" : "none",
          }}
        />
      )}
      {/* Bottom glow line on focus */}
      <motion.div
        className="absolute bottom-0 left-0 h-px"
        animate={{ width: focused ? "100%" : "0%" }}
        style={{
          background: "linear-gradient(90deg, #00F5FF, #7B2FFF)",
          borderRadius: "0 0 8px 8px",
          boxShadow: "0 0 8px rgba(0,245,255,0.5)",
        }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
}

/* ── Contact Info Item ─── */
function ContactItem({ label, value, href, icon, color }: {
  label: string; value: string; href: string | null; icon: React.ReactNode; color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex items-center gap-3 group"
    >
      <motion.div
        className="w-10 h-10 rounded flex items-center justify-center shrink-0"
        style={{ background: `${color}10`, border: `1px solid ${color}25`, color }}
        whileHover={{ scale: 1.1, boxShadow: `0 0 15px ${color}40` }}
      >
        {icon}
      </motion.div>
      <div>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.2em", color: "var(--text-dim)", textTransform: "uppercase" }}>
          {label}
        </p>
        {href ? (
          <motion.a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            style={{ color: "#E8F4FF", fontSize: "0.85rem", textDecoration: "none", fontFamily: "var(--font-body)" }}
            whileHover={{ color, x: 3 }}
          >
            {value}
          </motion.a>
        ) : (
          <span style={{ color: "#E8F4FF", fontSize: "0.85rem", fontFamily: "var(--font-body)" }}>{value}</span>
        )}
      </div>
    </motion.div>
  );
}

/* ── Contact Section ─── */
export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  const contacts = [
    {
      label: "Email",
      value: "sumanmondal06121977@gmail.com",
      href: "mailto:sumanmondal06121977@gmail.com",
      color: "#00F5FF",
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      value: "github.com/suman0309",
      href: "https://github.com/suman0309",
      color: "#7B2FFF",
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      value: "suman-mondal-066683365",
      href: "https://www.linkedin.com/in/suman-mondal-066683365/",
      color: "#00FF88",
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: "Location",
      value: "Bhubaneswar, Odisha, India",
      href: null,
      color: "#FF006E",
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-28 overflow-hidden"
      style={{ background: "var(--bg-deep)" }}
    >
      {/* BG effects */}
      <div className="glow-orb glow-orb-purple absolute" style={{ width: 500, height: 500, bottom: "-10%", left: "-10%" }} />
      <div className="glow-orb glow-orb-cyan absolute" style={{ width: 400, height: 400, top: "-10%", right: "0" }} />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(0,245,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Animated corner circuits */}
      <div className="absolute top-0 left-0 w-48 h-48 pointer-events-none opacity-20">
        <svg viewBox="0 0 200 200" fill="none">
          {[20, 50, 80].map((r) => <circle key={r} cx="0" cy="0" r={r} stroke="#00F5FF" strokeWidth="0.5" />)}
          {[0, 30, 60, 90].map((a) => (
            <line key={a} x1={0} y1={0}
              x2={120 * Math.cos(a * Math.PI / 180)}
              y2={120 * Math.sin(a * Math.PI / 180)}
              stroke="#00F5FF" strokeWidth="0.5" />
          ))}
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="section-label mb-5">&gt; 04_CONNECT.INIT</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              <span style={{ color: "#E8F4FF" }}>Let&apos;s Build{" "}</span>
              <span
                style={{
                  background: "linear-gradient(135deg, #00F5FF, #7B2FFF, #FF006E)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  display: "block",
                }}
              >
                The Future
              </span>
            </h2>
            <p className="text-sm leading-relaxed mb-10" style={{ color: "var(--text-muted)", lineHeight: "1.8" }}>
              I&apos;m always open to discussing new projects, collaborations, internships, or just a friendly conversation
              about tech and innovation. Let&apos;s create something extraordinary together.
            </p>

            <div className="flex flex-col gap-6">
              {contacts.map((c) => (
                <ContactItem key={c.label} {...c} />
              ))}
            </div>

            {/* Status indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-10 flex items-center gap-3 px-4 py-3 rounded"
              style={{ background: "rgba(0,255,136,0.05)", border: "1px solid rgba(0,255,136,0.15)", width: "fit-content" }}
            >
              <motion.div
                className="w-2 h-2 rounded-full"
                style={{ background: "#00FF88" }}
                animate={{ opacity: [1, 0.2, 1], scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#00FF88", letterSpacing: "0.1em" }}>
                AVAILABLE · READY_TO_COLLABORATE
              </span>
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <div className="cyber-card p-7 relative">
              {/* Animated corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8" style={{ borderTop: "2px solid #00F5FF", borderLeft: "2px solid #00F5FF" }} />
              <div className="absolute top-0 right-0 w-8 h-8" style={{ borderTop: "2px solid #7B2FFF", borderRight: "2px solid #7B2FFF" }} />
              <div className="absolute bottom-0 left-0 w-8 h-8" style={{ borderBottom: "2px solid #FF006E", borderLeft: "2px solid #FF006E" }} />
              <div className="absolute bottom-0 right-0 w-8 h-8" style={{ borderBottom: "2px solid #00F5FF", borderRight: "2px solid #00F5FF" }} />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-14"
                >
                  <motion.div
                    className="text-6xl mb-5"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.6 }}
                  >
                    ✅
                  </motion.div>
                  <h3
                    className="text-xl font-bold mb-3"
                    style={{ fontFamily: "var(--font-display)", color: "#00F5FF" }}
                  >
                    TRANSMISSION_SENT
                  </h3>
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)", letterSpacing: "0.05em" }}>
                    &gt; Message received. Response incoming...
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#00F5FF" }} />
                    <h3
                      style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", color: "#E8F4FF", letterSpacing: "0.08em" }}
                    >
                      SEND_MESSAGE
                    </h3>
                  </div>

                  <CyberInput id="c-name" label="Your Name" />
                  <CyberInput id="c-email" label="Email Address" type="email" />
                  <CyberInput id="c-subject" label="Subject" />
                  <CyberInput id="c-message" label="Message" isTextarea />

                  <motion.button
                    id="contact-submit"
                    type="submit"
                    className="btn-primary w-full justify-center mt-2"
                    style={{ padding: "14px 20px" }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {loading ? (
                        <>
                          <motion.div
                            className="w-3 h-3 rounded-full border border-white border-t-transparent"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
                          />
                          TRANSMITTING...
                        </>
                      ) : (
                        <>
                          TRANSMIT_MESSAGE
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="22" y1="2" x2="11" y2="13" />
                            <polygon points="22,2 15,22 11,13 2,9" />
                          </svg>
                        </>
                      )}
                    </span>
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(0,245,255,0.08)" }}
        >
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-dim)", letterSpacing: "0.1em" }}>
            © 2025 SUMAN_MONDAL · ALL_RIGHTS_RESERVED
          </p>
          <div className="flex items-center gap-3" style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem" }}>
            <span style={{ color: "var(--text-dim)" }}>BUILT_WITH</span>
            <span style={{ color: "#00F5FF" }}>Next.js</span>
            <span style={{ color: "var(--text-dim)" }}>·</span>
            <span style={{ color: "#7B2FFF" }}>Framer Motion</span>
            <span style={{ color: "var(--text-dim)" }}>·</span>
            <span style={{ color: "#FF006E" }}>Three.js</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
