"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import HeroCanvas3D from "./HeroCanvas";

const ROLES = ["AI/ML Developer", "Full-Stack Engineer", "DSA Enthusiast", "Open Source Builder"];

/* ── Typewriter Role ─── */
function TypewriterRole() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[index];
    const speed = deleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, displayed.length + 1));
        if (displayed.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        setDisplayed(current.slice(0, displayed.length - 1));
        if (displayed.length === 0) {
          setDeleting(false);
          setIndex((p) => (p + 1) % ROLES.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayed, deleting, index]);

  return (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        color: "#00F5FF",
        fontSize: "1.1rem",
        letterSpacing: "0.08em",
      }}
    >
      {displayed}
      <span
        style={{
          borderRight: "2px solid #00F5FF",
          marginLeft: 2,
          animation: "blink-cursor 0.8s infinite",
          display: "inline-block",
          height: "1em",
          verticalAlign: "text-bottom",
        }}
      />
    </span>
  );
}

/* ── Glitch Heading ─── */
function GlitchHeading({ text, color = "#E8F4FF" }: { text: string; color?: string }) {
  return (
    <span
      className="relative inline-block"
      data-text={text}
      style={{ color }}
    >
      {text}
      <span
        className="absolute inset-0"
        style={{
          color: "#00F5FF",
          clipPath: "inset(0 0 95% 0)",
          animation: "glitch-1 6s infinite",
          opacity: 0.7,
        }}
        aria-hidden
      >
        {text}
      </span>
      <span
        className="absolute inset-0"
        style={{
          color: "#FF006E",
          clipPath: "inset(70% 0 0 0)",
          animation: "glitch-2 6s infinite 0.1s",
          opacity: 0.5,
        }}
        aria-hidden
      >
        {text}
      </span>
    </span>
  );
}

/* ── Cyber Stat ─── */
function CyberStat({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      className="cyber-card p-5 text-center flex flex-col items-center gap-1"
    >
      <div
        className="stat-number"
        style={{
          background: `linear-gradient(135deg, ${color}, #00F5FF)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          filter: `drop-shadow(0 0 10px ${color}66)`,
        }}
      >
        {value}
      </div>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.6rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--text-muted)",
        }}
      >
        {label}
      </span>
    </motion.div>
  );
}

/* ── Matrix Rain (column) — deterministic to avoid hydration mismatch ─── */
function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function MatrixRain() {
  const chars = "01ABCDEF∞∆Ω∑∏∈";
  const columns = 12;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
      {Array.from({ length: columns }).map((_, col) => {
        const dur = seededRandom(col * 17) * 8 + 6;
        const del = seededRandom(col * 31) * 5;
        return (
          <motion.div
            key={col}
            className="absolute top-0 bottom-0 flex flex-col"
            style={{
              left: `${(col / columns) * 100}%`,
              width: 20,
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: "#00F5FF",
              lineHeight: 1.4,
            }}
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: dur, repeat: Infinity, ease: "linear", delay: del }}
          >
            {Array.from({ length: 30 }).map((_, i) => {
              const opacity = seededRandom(col * 100 + i);
              const charIdx = Math.floor(seededRandom(col * 200 + i) * chars.length);
              return (
                <span key={i} style={{ opacity }}>
                  {chars[charIdx]}
                </span>
              );
            })}
          </motion.div>
        );
      })}
    </div>
  );
}

/* ── Hero Section ─── */
export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen w-full flex items-center overflow-hidden cyber-grid"
      style={{ background: "var(--bg-void)" }}
    >
      {/* Deep space gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 10% 50%, rgba(123,47,255,0.12) 0%, transparent 60%), radial-gradient(ellipse 50% 70% at 90% 20%, rgba(0,245,255,0.08) 0%, transparent 60%)",
        }}
      />

      {/* Glow orbs */}
      <div className="glow-orb glow-orb-purple absolute" style={{ width: 500, height: 500, top: "10%", left: "-10%" }} />
      <div className="glow-orb glow-orb-cyan absolute" style={{ width: 400, height: 400, bottom: "10%", right: "5%" }} />

      {/* Matrix rain */}
      <MatrixRain />

      {/* Horizontal scan lines */}
      <motion.div
        className="absolute left-0 right-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,245,255,0.3), transparent)" }}
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
      />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 w-full pt-32 pb-24"
        style={{ y, opacity }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Status badge */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded"
                style={{ background: "rgba(0,245,255,0.06)", border: "1px solid rgba(0,245,255,0.2)" }}>
                <motion.div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "#00FF88" }}
                  animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.15em", color: "#00FF88" }}>
                  AVAILABLE_FOR_HIRE
                </span>
              </div>
              <div className="holo-badge">KIIT University · 2024–Present</div>
            </motion.div>

            {/* Name with glitch */}
            <motion.div variants={itemVariants}>
              <motion.h1
                className="font-bold leading-none"
                style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.8rem, 8vw, 5.5rem)" }}
              >
                <GlitchHeading text="SUMAN" color="#E8F4FF" />
                <br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #00F5FF 0%, #7B2FFF 50%, #FF006E 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    filter: "drop-shadow(0 0 20px rgba(0,245,255,0.3))",
                    display: "block",
                  }}
                >
                  MONDAL
                </span>
              </motion.h1>
            </motion.div>

            {/* Role */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 text-lg">
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}>
                &gt;_
              </span>
              <TypewriterRole />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="max-w-lg leading-relaxed"
              style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.8" }}
            >
              B.Tech CSE student at{" "}
              <span style={{ color: "#00F5FF", fontWeight: 600 }}>KIIT University</span>{" "}
              with a{" "}
              <span style={{ color: "#7B2FFF", fontWeight: 600 }}>9.02 CGPA</span>.
              SIH finalist, Hackfest 2025 participant, and{" "}
              <span style={{ color: "#FF006E", fontWeight: 600 }}>4× Meta certified</span>{" "}
              developer — building the future with AI/ML & full-stack tech.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <motion.a
                href="#projects"
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  EXPLORE_WORK
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </motion.a>
              <motion.a
                href="#contact"
                className="btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                INIT_CONTACT
              </motion.a>
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ borderColor: "#7B2FFF", color: "#7B2FFF" }}
                whileHover={{ scale: 1.05, background: "rgba(123,47,255,0.1)", boxShadow: "0 0 20px rgba(123,47,255,0.4)" }}
                whileTap={{ scale: 0.97 }}
              >
                RESUME.PDF
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3 max-w-xs">
              <CyberStat value="9.02" label="CGPA" color="#00F5FF" />
              <CyberStat value="4×" label="CERTS" color="#7B2FFF" />
              <CyberStat value="3+" label="PROJECTS" color="#FF006E" />
            </motion.div>

            {/* Social links */}
            <motion.div variants={itemVariants} className="flex items-center gap-4">
              {[
                { href: "https://github.com/suman0309", label: "GitHub" },
                { href: "https://linkedin.com/in/suman-mondal-066683365", label: "LinkedIn" },
                { href: "mailto:sumanmondal06121977@gmail.com", label: "Email" },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                    color: "var(--text-dim)",
                    textDecoration: "none",
                  }}
                  whileHover={{ color: "#00F5FF", y: -2 }}
                >
                  {s.label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="hidden lg:flex justify-center items-center"
            style={{ height: 520 }}
          >
            <HeroCanvas3D />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.3em", color: "var(--text-dim)" }}>
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: 1,
            height: 40,
            background: "linear-gradient(to bottom, #00F5FF, transparent)",
            boxShadow: "0 0 6px #00F5FF",
          }}
        />
      </motion.div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-12 h-12 pointer-events-none opacity-40"
        style={{ borderTop: "1px solid #00F5FF", borderLeft: "1px solid #00F5FF" }} />
      <div className="absolute top-8 right-8 w-12 h-12 pointer-events-none opacity-40"
        style={{ borderTop: "1px solid #7B2FFF", borderRight: "1px solid #7B2FFF" }} />
      <div className="absolute bottom-8 left-8 w-12 h-12 pointer-events-none opacity-40"
        style={{ borderBottom: "1px solid #FF006E", borderLeft: "1px solid #FF006E" }} />
      <div className="absolute bottom-8 right-8 w-12 h-12 pointer-events-none opacity-40"
        style={{ borderBottom: "1px solid #00F5FF", borderRight: "1px solid #00F5FF" }} />
    </section>
  );
}
