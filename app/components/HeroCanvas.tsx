"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

/* ── 3D rotating rings using CSS transforms ─── */
function RotatingRings() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {/* Ring 1 */}
      <motion.div
        className="absolute"
        style={{
          width: 400, height: 400,
          border: "1px solid rgba(0,245,255,0.15)",
          borderRadius: "50%",
          transform: "rotateX(75deg)",
        }}
        animate={{ rotateZ: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      {/* Ring 2 */}
      <motion.div
        className="absolute"
        style={{
          width: 550, height: 550,
          border: "1px solid rgba(123,47,255,0.1)",
          borderRadius: "50%",
          transform: "rotateX(75deg) rotateY(30deg)",
        }}
        animate={{ rotateZ: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      {/* Ring 3 */}
      <motion.div
        className="absolute"
        style={{
          width: 700, height: 700,
          border: "1px solid rgba(255,0,110,0.06)",
          borderRadius: "50%",
          transform: "rotateX(75deg) rotateY(-20deg)",
        }}
        animate={{ rotateZ: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      />
      {/* Dashed ring with dots */}
      <motion.div
        className="absolute"
        style={{
          width: 320, height: 320,
          border: "1px dashed rgba(0,245,255,0.2)",
          borderRadius: "50%",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        {/* Orbiting dots */}
        {[0, 72, 144, 216, 288].map((angle, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: i % 2 === 0 ? "#00F5FF" : "#7B2FFF",
              boxShadow: i % 2 === 0 ? "0 0 8px #00F5FF" : "0 0 8px #7B2FFF",
              top: "50%", left: "50%",
              transform: `rotate(${angle}deg) translateX(160px) translateY(-50%)`,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}

/* ── 3D Floating Cube ─── */
function FloatingCube({ size = 60, x = 0, y = 0, color = "#00F5FF", delay = 0 }: {
  size?: number; x?: number; y?: number; color?: string; delay?: number;
}) {
  return (
    <motion.div
      className="absolute"
      style={{ left: x, top: y, width: size, height: size }}
      animate={{ y: [0, -20, 0], rotate: [0, 15, -15, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <div
        style={{
          width: "100%", height: "100%",
          border: `1px solid ${color}`,
          borderRadius: 4,
          background: `rgba(${color === "#00F5FF" ? "0,245,255" : color === "#7B2FFF" ? "123,47,255" : "255,0,110"},0.05)`,
          boxShadow: `0 0 15px ${color}44, inset 0 0 15px ${color}11`,
          transform: "perspective(400px) rotateX(20deg) rotateY(30deg)",
        }}
      />
    </motion.div>
  );
}

/* ── Scan Line Effect ─── */
function ScanLine() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(0,245,255,0.5), transparent)",
          top: "0%",
        }}
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
      />
    </div>
  );
}

/* ── ThreeJS-style 3D scene using CSS transforms ─── */
export default function HeroCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rx = ((e.clientY - cy) / rect.height) * -15;
      const ry = ((e.clientX - cx) / rect.width) * 15;
      container.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    };

    const onMouseLeave = () => {
      container.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      container.style.transition = "transform 0.8s ease";
    };

    const parent = container.parentElement;
    parent?.addEventListener("mousemove", onMouseMove);
    parent?.addEventListener("mouseleave", onMouseLeave);
    return () => {
      parent?.removeEventListener("mousemove", onMouseMove);
      parent?.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div className="relative w-full h-full" style={{ minHeight: 500 }}>
      {/* 3D rings */}
      <RotatingRings />
      <ScanLine />

      {/* Floating geometric shapes */}
      <FloatingCube size={40} x={40} y={60} color="#00F5FF" delay={0} />
      <FloatingCube size={25} x={380} y={100} color="#7B2FFF" delay={1} />
      <FloatingCube size={35} x={60} y={340} color="#FF006E" delay={2} />

      {/* Profile container with 3D effect */}
      <div
        ref={containerRef}
        className="absolute inset-0 flex items-center justify-center"
        style={{ transition: "transform 0.1s ease" }}
      >
        {/* Outer glow ring */}
        <motion.div
          className="absolute"
          style={{
            width: 340, height: 340,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(123,47,255,0.15) 0%, rgba(0,245,255,0.05) 60%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Hexagon frame */}
        <motion.div
          className="absolute"
          style={{
            width: 310, height: 310,
            background: "transparent",
            border: "2px solid transparent",
            borderRadius: "50%",
            backgroundImage: "conic-gradient(from 0deg, #00F5FF, #7B2FFF, #FF006E, #00F5FF)",
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), white calc(100% - 2px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), white calc(100% - 2px))",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        {/* Profile picture */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          className="profile-pic-container"
          style={{ width: 280, height: 280 }}
        >
          {/* Spinning outer ring */}
          <motion.div
            className="absolute"
            style={{
              inset: -6,
              borderRadius: "50%",
              background: "conic-gradient(from 0deg, #00F5FF, #7B2FFF, #FF006E, #00FF88, #00F5FF)",
              zIndex: -1,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          <div
            className="absolute"
            style={{
              inset: -4, borderRadius: "50%",
              background: "#020409",
              zIndex: -1,
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/profile.png"
            alt="Suman Mondal"
            className="profile-pic"
            style={{
              width: "100%", height: "100%",
              objectFit: "cover",
              borderRadius: "50%",
              position: "relative",
              zIndex: 1,
            }}
          />
          {/* Overlay gradient for depth */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle at 70% 30%, transparent 50%, rgba(0,245,255,0.08) 100%)",
              zIndex: 2,
            }}
          />
        </motion.div>

        {/* Data readout badges */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 }}
          className="absolute right-0 top-1/4 flex flex-col gap-2"
        >
          {[
            { label: "CGPA", value: "9.02", color: "#00F5FF" },
            { label: "RANK", value: "#1", color: "#7B2FFF" },
            { label: "META", value: "4×", color: "#FF006E" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 px-3 py-1.5"
              style={{
                background: "rgba(2,4,9,0.8)",
                border: `1px solid ${item.color}40`,
                borderRadius: 6,
                backdropFilter: "blur(10px)",
              }}
            >
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: item.color, boxShadow: `0 0 6px ${item.color}` }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: item.color, letterSpacing: "0.1em" }}>
                {item.label}
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#E8F4FF", fontWeight: 600 }}>
                {item.value}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
