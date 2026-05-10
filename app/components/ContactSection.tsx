"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import * as THREE from "three";
import dynamic from "next/dynamic";

/* ── Contact 3D Background ─── */
function ContactKnot() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = clock.getElapsedTime() * 0.15;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.22;
  });

  return (
    <>
      <color attach="background" args={["#050505"]} />
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 3]} intensity={4} color="#00f5ff" />
      <pointLight position={[3, 2, -2]} intensity={3} color="#7b2fbe" />

      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.2, 0.35, 180, 20, 2, 3]} />
        <meshStandardMaterial
          color="#050510"
          wireframe
          emissive="#00f5ff"
          emissiveIntensity={0.4}
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Outer glow halo */}
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.25, 0.37, 90, 10, 2, 3]} />
        <meshStandardMaterial
          color="#7b2fbe"
          wireframe
          emissive="#7b2fbe"
          emissiveIntensity={0.3}
          transparent
          opacity={0.2}
        />
      </mesh>
    </>
  );
}

/* ── Input Field ─── */
function FloatInput({
  id,
  label,
  type = "text",
  isTextarea = false,
}: {
  id: string;
  label: string;
  type?: string;
  isTextarea?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const active = focused || value.length > 0;

  const baseStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(13,13,20,0.8)",
    border: `1px solid ${focused ? "rgba(0,245,255,0.4)" : "rgba(255,255,255,0.06)"}`,
    borderRadius: "10px",
    padding: isTextarea ? "1.5rem 1.25rem 0.75rem" : "1.4rem 1.25rem 0.5rem",
    color: "#e8e8e8",
    fontSize: "0.9rem",
    fontFamily: "var(--font-inter), sans-serif",
    outline: "none",
    resize: "none" as const,
    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
    boxShadow: focused ? "0 0 20px rgba(0,245,255,0.08)" : "none",
  };

  return (
    <div className="relative">
      <label
        htmlFor={id}
        style={{
          position: "absolute",
          left: "1.25rem",
          top: active ? "0.5rem" : isTextarea ? "1rem" : "50%",
          transform: active ? "none" : isTextarea ? "none" : "translateY(-50%)",
          fontSize: active ? "0.65rem" : "0.85rem",
          color: focused ? "#00f5ff" : "#444460",
          transition: "all 0.2s ease",
          pointerEvents: "none",
          letterSpacing: active ? "0.08em" : "0",
          textTransform: active ? "uppercase" : "none",
        }}
      >
        {label}
      </label>
      {isTextarea ? (
        <textarea
          id={id}
          rows={5}
          style={baseStyle}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      ) : (
        <input
          id={id}
          type={type}
          style={baseStyle}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      )}
    </div>
  );
}

/* ── Contact Section ─── */
export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-28 min-h-screen flex items-center overflow-hidden">
      {/* 3D Background */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ opacity: 0.6 }}
      >
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ContactKnot />
        </Canvas>
      </div>

      {/* Dark gradient over canvas */}
      <div
        className="absolute inset-0 z-1 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(5,5,5,0.4) 0%, rgba(5,5,5,0.92) 70%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="section-label mb-6">04 — Connect</p>
            <h2
              className="text-4xl sm:text-5xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "var(--font-space), sans-serif", color: "#e8e8e8" }}
            >
              Let&apos;s Build
              <br />
              <span className="gradient-text">Something Insane</span>
            </h2>
            <p className="text-base leading-relaxed mb-10" style={{ color: "#555570" }}>
              I&apos;m always open to discussing new projects, creative collaborations, internships, or opportunities to be part of something great.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col gap-4">
              {[
                {
                  label: "Email",
                  value: "sumanmondal06121977@gmail.com",
                  href: "mailto:sumanmondal06121977@gmail.com",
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
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                  ),
                },
                {
                  label: "LinkedIn",
                  value: "linkedin.com/in/suman-mondal-066683365",
                  href: "https://www.linkedin.com/in/suman-mondal-066683365/",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  ),
                },
                {
                  label: "Location",
                  value: "Bhubaneswar, Odisha, India",
                  href: null as string | null,
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  ),
                },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.6 }}
                  className="flex items-center gap-3 group"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "rgba(0,245,255,0.08)", color: "#00f5ff" }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider mb-0.5" style={{ color: "#444460" }}>
                      {item.label}
                    </p>
                    {item.href ? (
                      <motion.a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-sm font-medium transition-colors"
                        style={{ color: "#e8e8e8" }}
                        whileHover={{ color: "#00f5ff", x: 2 }}
                      >
                        {item.value}
                      </motion.a>
                    ) : (
                      <span className="text-sm font-medium" style={{ color: "#e8e8e8" }}>
                        {item.value}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <div className="glass rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl"
                    style={{ background: "rgba(0,245,255,0.1)", boxShadow: "0 0 30px rgba(0,245,255,0.2)" }}
                  >
                    ✨
                  </div>
                  <h3
                    className="text-xl font-bold mb-3"
                    style={{ fontFamily: "var(--font-space), sans-serif", color: "#e8e8e8" }}
                  >
                    Message sent!
                  </h3>
                  <p className="text-sm" style={{ color: "#555570" }}>
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <h3
                    className="text-lg font-semibold mb-2"
                    style={{ fontFamily: "var(--font-space), sans-serif", color: "#e8e8e8" }}
                  >
                    Send a Message
                  </h3>
                  <FloatInput id="contact-name" label="Your Name" />
                  <FloatInput id="contact-email" label="Email Address" type="email" />
                  <FloatInput id="contact-subject" label="Subject" />
                  <FloatInput id="contact-message" label="Message" isTextarea />

                  <motion.button
                    type="submit"
                    className="btn-primary w-full justify-center mt-2"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Send Message
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22,2 15,22 11,13 2,9 22,2" />
                    </svg>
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
          transition={{ delay: 0.5 }}
          className="mt-20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
        >
          <p className="text-xs" style={{ color: "#333350" }}>
            © 2025 Suman Mondal. Crafted with passion & caffeine.
          </p>
          <div className="flex items-center gap-1 text-xs" style={{ color: "#333350" }}>
            <span>Built with</span>
            <span style={{ color: "#00f5ff" }}> Next.js</span>
            <span> · </span>
            <span style={{ color: "#7b2fbe" }}>Three.js</span>
            <span> · </span>
            <span style={{ color: "#e8e8e8" }}>Framer Motion</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
