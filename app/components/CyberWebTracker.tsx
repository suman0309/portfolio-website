"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const sections = [
  { id: "hero", label: "INIT", num: "01" },
  { id: "experience", label: "LOG", num: "02" },
  { id: "projects", label: "SYS", num: "03" },
  { id: "contact", label: "NET", num: "04" },
];

export default function CyberNavTracker() {
  const [active, setActive] = useState("hero");
  const [progress, setProgress] = useState(0);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => setProgress(v));
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    const onScroll = () => {
      const reversed = [...sections].reverse();
      for (const section of reversed) {
        const el = document.getElementById(section.id);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActive(section.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-4"
      style={{ fontFamily: "var(--font-mono)" }}
    >
      {/* Progress bar */}
      <div
        className="w-px h-16 mb-2 rounded-full overflow-hidden"
        style={{ background: "rgba(0,245,255,0.08)" }}
      >
        <motion.div
          className="w-full origin-top"
          style={{
            scaleY: scrollYProgress,
            height: "100%",
            background: "linear-gradient(to bottom, #00F5FF, #7B2FFF)",
            boxShadow: "0 0 6px rgba(0,245,255,0.5)",
          }}
        />
      </div>

      {sections.map((s) => {
        const isActive = active === s.id;
        return (
          <motion.a
            key={s.id}
            href={`#${s.id}`}
            className="flex flex-col items-center gap-1 group"
            whileHover={{ x: -4 }}
          >
            {/* Dot */}
            <motion.div
              className="rounded-full"
              animate={{
                width: isActive ? 8 : 4,
                height: isActive ? 8 : 4,
                background: isActive ? "#00F5FF" : "rgba(0,245,255,0.25)",
                boxShadow: isActive ? "0 0 10px rgba(0,245,255,0.8)" : "none",
              }}
              transition={{ duration: 0.3 }}
            />
            {/* Label (only active) */}
            <motion.span
              animate={{ opacity: isActive ? 1 : 0.3, color: isActive ? "#00F5FF" : "var(--text-dim)" }}
              style={{ fontSize: "0.45rem", letterSpacing: "0.15em", writingMode: "vertical-rl" }}
            >
              {s.num}_{s.label}
            </motion.span>
          </motion.a>
        );
      })}

      {/* Progress percentage */}
      <div className="mt-2" style={{ fontSize: "0.45rem", color: "var(--text-dim)", letterSpacing: "0.1em" }}>
        {Math.round(progress * 100)}%
      </div>
    </div>
  );
}
