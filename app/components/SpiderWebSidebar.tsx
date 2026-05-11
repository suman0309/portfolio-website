"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* ── Left Vertical Info Bar ─── */
export default function SpiderWebSidebar() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  const socials = [
    { label: "GH", href: "https://github.com/suman0309" },
    { label: "IN", href: "https://linkedin.com/in/suman-mondal-066683365" },
    { label: "ML", href: "mailto:sumanmondal06121977@gmail.com" },
  ];

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-4">
      {/* Email rotated */}
      <div
        style={{
          writingMode: "vertical-rl",
          fontFamily: "var(--font-mono)",
          fontSize: "0.55rem",
          letterSpacing: "0.18em",
          color: "var(--text-dim)",
          transform: "rotate(180deg)",
          marginBottom: 16,
        }}
      >
        sumanmondal06121977@gmail.com
      </div>

      {/* Line */}
      <div style={{ width: 1, height: 60, background: "linear-gradient(to bottom, transparent, rgba(0,245,255,0.3))" }} />

      {/* Socials */}
      {socials.map((s) => (
        <motion.a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 flex items-center justify-center rounded"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6rem",
            color: "var(--text-dim)",
            border: "1px solid rgba(0,245,255,0.12)",
            background: "rgba(0,245,255,0.02)",
            letterSpacing: "0.05em",
            textDecoration: "none",
          }}
          whileHover={{
            color: "#00F5FF",
            borderColor: "rgba(0,245,255,0.5)",
            boxShadow: "0 0 10px rgba(0,245,255,0.3)",
            y: -3,
          }}
        >
          {s.label}
        </motion.a>
      ))}

      {/* Line */}
      <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, rgba(0,245,255,0.3), transparent)" }} />
    </div>
  );
}
