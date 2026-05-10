"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ROLES = ["AI/ML Developer", "Full-Stack Engineer", "DSA Enthusiast", "Open Source Builder"];

/* ── Role Cycler ─── */
function RoleCycler() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((p) => (p + 1) % ROLES.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative overflow-hidden" style={{ height: "2rem", minWidth: "220px" }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -28, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center font-bold"
          style={{ color: "#CC0000", fontFamily: "var(--font-heading)", fontSize: "1.25rem", whiteSpace: "nowrap" }}
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/* ── Stat Card ─── */
function StatCard({ value, label, icon }: { value: string; label: string; icon: string }) {
  return (
    <motion.div
      className="card px-5 py-4 flex flex-col gap-1 text-center"
      whileHover={{ scale: 1.04, y: -3 }}
    >
      <span className="text-2xl mb-1">{icon}</span>
      <span className="text-2xl font-bold gradient-text" style={{ fontFamily: "var(--font-heading)" }}>{value}</span>
      <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>{label}</span>
    </motion.div>
  );
}

/* ── SVG Spider-Man Hero Illustration ─── */
function SpiderManHero() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
      className="relative flex items-center justify-center"
    >
      {/* Glow circle */}
      <div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(204,0,0,0.12) 0%, rgba(255,179,186,0.08) 50%, transparent 70%)",
        }}
      />
      {/* Web lines radiating */}
      <svg className="absolute w-96 h-96 animate-spin-slow" viewBox="0 0 400 400" fill="none">
        {[0,30,60,90,120,150,180,210,240,270,300,330].map((angle) => (
          <line
            key={angle}
            x1="200" y1="200"
            x2={200 + 190 * Math.cos((angle * Math.PI) / 180)}
            y2={200 + 190 * Math.sin((angle * Math.PI) / 180)}
            stroke="#CC0000" strokeWidth="0.7" opacity="0.15"
          />
        ))}
        {[40, 80, 120, 160, 190].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} stroke="#CC0000" strokeWidth="0.6" opacity="0.1" />
        ))}
      </svg>

      {/* Spider-Man SVG figure — large, dynamic */}
      <svg
        width="320"
        height="380"
        viewBox="0 0 320 380"
        className="relative z-10 animate-float"
        style={{ filter: "drop-shadow(0 20px 40px rgba(204,0,0,0.25))" }}
      >
        {/* Web from left hand going up-left */}
        <path d="M95 140 Q40 80 10 30" stroke="#CC0000" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M95 140 Q30 100 5 60" stroke="#CC0000" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.4" />
        <path d="M95 140 Q50 90 20 45" stroke="#CC0000" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.25" />

        {/* Web from right hand going up-right */}
        <path d="M225 140 Q280 80 310 30" stroke="#CC0000" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M225 140 Q290 100 315 60" stroke="#CC0000" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.4" />

        {/* Body */}
        <ellipse cx="160" cy="210" rx="52" ry="68" fill="#CC0000" />
        {/* Legs */}
        <path d="M130 268 Q110 310 100 350" stroke="#003B8E" strokeWidth="22" strokeLinecap="round" fill="none" />
        <path d="M190 268 Q210 310 220 350" stroke="#003B8E" strokeWidth="22" strokeLinecap="round" fill="none" />
        {/* Feet */}
        <ellipse cx="100" cy="353" rx="16" ry="9" fill="#003B8E" />
        <ellipse cx="220" cy="353" rx="16" ry="9" fill="#003B8E" />
        {/* Arms */}
        <path d="M112 190 Q70 160 50 140" stroke="#CC0000" strokeWidth="20" strokeLinecap="round" fill="none" />
        <path d="M208 190 Q250 160 270 140" stroke="#CC0000" strokeWidth="20" strokeLinecap="round" fill="none" />
        {/* Hands */}
        <ellipse cx="52" cy="138" rx="12" ry="10" fill="#CC0000" />
        <ellipse cx="268" cy="138" rx="12" ry="10" fill="#CC0000" />
        {/* Web shooter wrist left */}
        <rect x="44" y="142" width="16" height="7" rx="3" fill="#003B8E" />
        <rect x="260" y="142" width="16" height="7" rx="3" fill="#003B8E" />
        {/* Head */}
        <ellipse cx="160" cy="140" rx="46" ry="48" fill="#CC0000" />
        {/* Mask eyes — big comic style */}
        <ellipse cx="140" cy="134" rx="18" ry="15" fill="white" />
        <ellipse cx="180" cy="134" rx="18" ry="15" fill="white" />
        <ellipse cx="140" cy="134" rx="12" ry="10" fill="#003B8E" />
        <ellipse cx="180" cy="134" rx="12" ry="10" fill="#003B8E" />
        {/* Eye shine */}
        <ellipse cx="133" cy="130" rx="4" ry="3" fill="white" opacity="0.7" />
        <ellipse cx="173" cy="130" rx="4" ry="3" fill="white" opacity="0.7" />
        {/* Web lines on suit — horizontal */}
        {[150, 165, 180, 195, 210, 225, 245].map((y) => (
          <path
            key={y}
            d={`M${160 - Math.sqrt(Math.max(0, 52*52 - (y-210)*(y-210)/1.7))} ${y} Q160 ${y-4} ${160 + Math.sqrt(Math.max(0, 52*52 - (y-210)*(y-210)/1.7))} ${y}`}
            stroke="#8B0000" strokeWidth="1" fill="none" opacity="0.35"
          />
        ))}
        {/* Chest spider */}
        <path d="M160 195 L148 207 L140 220 L150 212 L160 222 L170 212 L180 220 L172 207 Z" fill="#1A1A1A" opacity="0.5" />
        <path d="M160 195 L155 180 M160 195 L165 180 M160 195 L145 188 M160 195 L175 188" stroke="#1A1A1A" strokeWidth="1.5" opacity="0.4" />
      </svg>
    </motion.div>
  );
}

/* ── Hero Section ─── */
export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center overflow-hidden web-bg">
      {/* Warm gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 20% 50%, rgba(255,240,230,0.85) 0%, rgba(255,248,242,0.6) 60%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 xl:px-24 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Text */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            {/* Pre-heading */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 mb-5">
              <div className="w-8 h-0.5 rounded-full" style={{ background: "#CC0000" }} />
              <span className="section-label">With great power comes great portfolio</span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="font-bold mb-3 leading-none tracking-tight"
              style={{ fontFamily: "var(--font-heading)", color: "#1A1A2E", fontSize: "clamp(3rem,8vw,5.5rem)" }}
            >
              Suman
              <br />
              <span className="gradient-text">Mondal</span>
            </motion.h1>

            {/* Role cycler */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-5 text-lg" style={{ color: "#6B6B80" }}>
              <span style={{ fontWeight: 500 }}>I build as a</span>
              <RoleCycler />
            </motion.div>

            {/* Description */}
            <motion.p variants={itemVariants} className="text-base leading-relaxed mb-8 max-w-lg" style={{ color: "#6B6B80" }}>
              B.Tech CSE student at{" "}
              <span style={{ color: "#1A1A2E", fontWeight: 600 }}>KIIT University</span>{" "}
              (9.02 CGPA). SIH finalist, Hackfest 2025 participant, and 4× Meta certified developer — swinging through
              full-stack and AI/ML.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12">
              <motion.a href="#projects" className="btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                View Projects
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.a>
              <motion.a href="#contact" className="btn-outline" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                Get in Touch
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 max-w-xs">
              <StatCard value="9.02" label="CGPA" icon="🎓" />
              <StatCard value="4×" label="Meta Certs" icon="📜" />
              <StatCard value="3+" label="Projects" icon="🚀" />
            </motion.div>
          </motion.div>

          {/* Right — Spider-Man illustration */}
          <div className="hidden lg:flex justify-center items-center">
            <SpiderManHero />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(to top, var(--bg-primary), transparent)" }}
      />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: "#A0A0B0" }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="w-0.5 h-8 rounded-full"
          style={{ background: "linear-gradient(to bottom, #CC0000, transparent)" }}
        />
      </motion.div>
    </section>
  );
}
