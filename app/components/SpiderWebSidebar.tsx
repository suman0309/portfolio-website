"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/* ── SVG Spider-Man figure ─────────────────────────────────── */
function SpiderManFigure({ scale = 1 }: { scale?: number }) {
  return (
    <svg
      width={52 * scale}
      height={70 * scale}
      viewBox="0 0 52 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Body */}
      <ellipse cx="26" cy="38" rx="10" ry="13" fill="#CC0000" />
      {/* Head */}
      <ellipse cx="26" cy="18" rx="9" ry="9.5" fill="#CC0000" />
      {/* Mask eyes */}
      <ellipse cx="22" cy="17" rx="4" ry="3" fill="white" opacity="0.9" />
      <ellipse cx="30" cy="17" rx="4" ry="3" fill="white" opacity="0.9" />
      <ellipse cx="22" cy="17" rx="2.5" ry="1.8" fill="#003B8E" />
      <ellipse cx="30" cy="17" rx="2.5" ry="1.8" fill="#003B8E" />
      {/* Chest spider symbol */}
      <path d="M26 30 L22 33 L20 37 L23 35 L26 38 L29 35 L32 37 L30 33 Z" fill="#1A1A1A" opacity="0.6" />
      {/* Left arm - shooting web upward */}
      <path d="M16 35 Q8 28 4 20" stroke="#003B8E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M16 35 Q6 32 2 27" stroke="#003B8E" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />
      {/* Right arm - hanging down */}
      <path d="M36 35 Q44 38 48 34" stroke="#003B8E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Legs */}
      <path d="M20 50 Q16 58 14 64" stroke="#003B8E" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M32 50 Q36 58 38 64" stroke="#003B8E" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Blue legs */}
      <path d="M20 38 L18 50 L14 64" stroke="#003B8E" strokeWidth="0" fill="#003B8E" opacity="0.8" />
      <ellipse cx="15" cy="63" rx="3" ry="2.5" fill="#003B8E" />
      <ellipse cx="38" cy="63" rx="3" ry="2.5" fill="#003B8E" />
      {/* Web lines on suit */}
      <path d="M17 20 Q26 25 35 20" stroke="#8B0000" strokeWidth="0.5" opacity="0.6" fill="none" />
      <path d="M15 25 Q26 31 37 25" stroke="#8B0000" strokeWidth="0.5" opacity="0.6" fill="none" />
    </svg>
  );
}

/* ── Web strand component ───────────────────────────────────── */
function WebStrand({ progress }: { progress: number }) {
  // Wavy web path going downward
  const height = 800;
  const points = [
    `M 26 0`,
    `Q 35 ${height * 0.15} 26 ${height * 0.3}`,
    `Q 17 ${height * 0.45} 26 ${height * 0.6}`,
    `Q 35 ${height * 0.75} 26 ${height * 0.9}`,
    `L 26 ${height}`,
  ].join(" ");

  const dashTotal = 1200;
  const dashOffset = dashTotal * (1 - progress);

  return (
    <svg
      width="52"
      height={height}
      viewBox={`0 0 52 ${height}`}
      style={{ overflow: "visible" }}
    >
      {/* Main web thread */}
      <path
        d={points}
        stroke="#CC0000"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={dashTotal}
        strokeDashoffset={dashOffset}
        style={{ transition: "stroke-dashoffset 0.05s linear" }}
      />
      {/* Secondary thinner threads */}
      <path
        d={points}
        stroke="#FFB3BA"
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={dashTotal}
        strokeDashoffset={dashOffset + 40}
        opacity="0.5"
        style={{ transition: "stroke-dashoffset 0.05s linear" }}
      />
      {/* Cross web lines at intervals */}
      {[0.2, 0.4, 0.6, 0.8].map((t) => {
        const y = height * t;
        const visible = progress > t;
        return (
          <g key={t} opacity={visible ? 1 : 0} style={{ transition: "opacity 0.3s" }}>
            <line x1="10" y1={y} x2="42" y2={y} stroke="#CC0000" strokeWidth="0.8" opacity="0.35" />
            <circle cx="26" cy={y} r="2.5" fill="#CC0000" opacity="0.5" />
          </g>
        );
      })}
    </svg>
  );
}

/* ── Main Spider-Man Sidebar ────────────────────────────────── */
export default function SpiderWebSidebar() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 25 });

  // Map scroll progress to a 0–1 value for the raw JS use
  const webProgress = useTransform(smoothProgress, [0, 1], [0, 1]);

  // Y position of Spider-Man: moves down the sidebar as scroll grows
  const spiderY = useTransform(smoothProgress, [0, 1], [0, 680]);

  // Convert for the JS WebStrand progress value
  // We need a reactive value — we'll use the raw scrollYProgress
  const progressRef = useRef(0);
  scrollYProgress.on("change", (v) => { progressRef.current = v; });

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="fixed left-4 top-16 z-30 hidden xl:flex flex-col items-center"
      style={{ height: "calc(100vh - 4rem)", pointerEvents: "none" }}
    >
      {/* Top anchor dot */}
      <div className="w-3 h-3 rounded-full bg-red-600 shadow-lg mb-0" style={{ boxShadow: "0 0 8px rgba(204,0,0,0.5)" }} />

      {/* Web strand + Spider-Man figure */}
      <div className="relative" style={{ height: "760px" }}>
        {/* Animated web using scrollYProgress */}
        <WebSVG scrollProgress={smoothProgress} />

        {/* Spider-Man figure hanging at scroll position */}
        <motion.div
          style={{ y: spiderY, x: -26 }}
          className="absolute top-0 left-1/2 animate-sway"
        >
          <SpiderManFigure />
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ── Web SVG that reads Framer Motion value ─────────────────── */
function WebSVG({ scrollProgress }: { scrollProgress: ReturnType<typeof useSpring> }) {
  const height = 760;
  const dashTotal = 1300;

  const dashOffset = useTransform(scrollProgress, [0, 1], [dashTotal, 0]);

  const points = [
    `M 6 0`,
    `Q 18 ${height * 0.15} 6 ${height * 0.3}`,
    `Q -4 ${height * 0.45} 6 ${height * 0.6}`,
    `Q 18 ${height * 0.75} 6 ${height * 0.9}`,
    `L 6 ${height}`,
  ].join(" ");

  return (
    <svg
      width="52"
      height={height}
      viewBox={`-20 0 52 ${height}`}
      style={{ overflow: "visible", position: "absolute", left: 0, top: 0 }}
    >
      {/* Shadow thread */}
      <motion.path
        d={points}
        stroke="rgba(204,0,0,0.12)"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={dashTotal}
        style={{ strokeDashoffset: dashOffset }}
      />
      {/* Main red thread */}
      <motion.path
        d={points}
        stroke="#CC0000"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={dashTotal}
        style={{ strokeDashoffset: dashOffset }}
      />
      {/* Highlight thread */}
      <motion.path
        d={points}
        stroke="#FFB3BA"
        strokeWidth="0.7"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={dashTotal}
        style={{ strokeDashoffset: useTransform(scrollProgress, [0, 1], [dashTotal, 20]) }}
        opacity={0.6}
      />
    </svg>
  );
}
