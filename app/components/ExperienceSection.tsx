"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const timelineItems = [
  {
    year: "2024 — Present",
    title: "B.Tech Computer Science & Engineering",
    org: "KIIT University, Bhubaneswar",
    badge: "9.02 CGPA",
    badgeColor: "#f59e0b",
    description:
      "Pursuing rigorous CSE coursework with focus on Data Structures, Algorithms, AI/ML, and Full-Stack Development. Consistently maintaining top academic performance.",
    icon: "🎓",
    side: "left",
  },
  {
    year: "Apr 2025",
    title: "Hackfest 2025 Participant",
    org: "IIT (ISM) Dhanbad",
    badge: "Hackathon",
    badgeColor: "#CC0000",
    description:
      "Competed at one of India's premier hackathons at IIT ISM Dhanbad, building innovative solutions under 24-hour pressure alongside teams from top institutions.",
    icon: "⚡",
    side: "right",
  },
  {
    year: "2024",
    title: "SIH Internal Hackathon — Finalist",
    org: "Smart India Hackathon",
    badge: "Finalist",
    badgeColor: "#7b2fbe",
    description:
      "Selected as finalist for Agrimate — an AI-powered agriculture management platform addressing crop disease detection, yield prediction, and farmer advisory systems.",
    icon: "🏆",
    side: "left",
  },
  {
    year: "2024",
    title: "4× Meta Certified Developer",
    org: "Meta / Coursera",
    badge: "Certified",
    badgeColor: "#22c55e",
    description:
      "Completed four Meta professional certifications: Introduction to JavaScript, HTML & CSS in Depth, React Basics, and Version Control.",
    icon: "📜",
    side: "right",
  },
];

/* ── Web connector between nodes ─── */
function WebConnector({ color }: { color: string }) {
  return (
    <svg className="absolute left-1/2 -translate-x-1/2" width="32" height="60" viewBox="0 0 32 60" style={{ top: "100%", zIndex: 1 }}>
      <path d="M16 0 Q20 15 16 30 Q12 45 16 60" stroke={color} strokeWidth="1.5" fill="none" opacity="0.4" strokeDasharray="4 3" />
    </svg>
  );
}

/* ── Timeline Node ─── */
function TimelineNode({ item, index }: { item: (typeof timelineItems)[0]; index: number }) {
  const isLeft = item.side === "left";

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      className="relative flex w-full mb-16"
      style={{
        paddingLeft: isLeft ? "0" : "calc(50% + 2rem)",
        paddingRight: isLeft ? "calc(50% + 2rem)" : "0",
      }}
    >
      <motion.div
        className="card p-6 max-w-sm w-full group"
        whileHover={{ scale: 1.02, y: -3 }}
      >
        {/* Web corner decoration */}
        <div className="absolute top-2 right-3 opacity-15">
          <svg width="30" height="30" viewBox="0 0 30 30">
            <circle cx="15" cy="15" r="12" stroke="#CC0000" strokeWidth="0.8" fill="none" />
            <circle cx="15" cy="15" r="6" stroke="#CC0000" strokeWidth="0.8" fill="none" />
            {[0,45,90,135].map((a) => (
              <line key={a}
                x1={15 + 3*Math.cos(a*Math.PI/180)} y1={15 + 3*Math.sin(a*Math.PI/180)}
                x2={15 + 13*Math.cos(a*Math.PI/180)} y2={15 + 13*Math.sin(a*Math.PI/180)}
                stroke="#CC0000" strokeWidth="0.8"
              />
            ))}
          </svg>
        </div>

        {/* Badge + year */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
            style={{ background: `${item.badgeColor}18`, color: item.badgeColor, border: `1px solid ${item.badgeColor}33` }}
          >
            {item.badge}
          </span>
          <span className="text-xs" style={{ color: "var(--text-light)" }}>{item.year}</span>
        </div>

        <h3 className="text-base font-bold mb-1" style={{ fontFamily: "var(--font-heading)", color: "#1A1A2E" }}>
          {item.title}
        </h3>
        <p className="text-xs font-semibold mb-3" style={{ color: "#CC0000" }}>{item.org}</p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{item.description}</p>
      </motion.div>

      {/* Center dot on timeline */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 + 0.3, type: "spring", stiffness: 350 }}
        className="absolute top-6 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 flex items-center justify-center"
        style={{
          background: "#FFF8F2",
          borderColor: item.badgeColor,
          boxShadow: `0 0 12px ${item.badgeColor}44`,
          zIndex: 2,
        }}
      >
        <div className="w-2 h-2 rounded-full" style={{ background: item.badgeColor }} />
      </motion.div>
    </motion.div>
  );
}

/* ── Experience Section ─── */
export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 80%", "end 20%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 30 });

  return (
    <section id="experience" className="relative py-28 overflow-hidden" ref={sectionRef}>
      {/* Web pattern accent */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" fill="none">
          {[20,50,80,110,140].map((r) => <circle key={r} cx="200" cy="0" r={r} stroke="#CC0000" strokeWidth="1" />)}
          {[0,30,60,90,120,150,180].map((a) => (
            <line key={a} x1={200} y1={0}
              x2={200 + 150*Math.cos((a-90)*Math.PI/180)}
              y2={150*Math.sin((a-90)*Math.PI/180)}
              stroke="#CC0000" strokeWidth="0.8"
            />
          ))}
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="section-label mb-4">02 — Journey</p>
          <h2 className="text-4xl sm:text-5xl font-bold" style={{ fontFamily: "var(--font-heading)", color: "#1A1A2E" }}>
            Experience &{" "}
            <span className="gradient-text">Achievements</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Scroll-driven fill line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block" style={{ background: "rgba(204,0,0,0.1)" }}>
            <motion.div
              className="absolute top-0 left-0 w-full origin-top"
              style={{
                scaleY,
                height: "100%",
                background: "linear-gradient(to bottom, #CC0000, #FFB3BA, #003B8E)",
              }}
            />
          </div>

          {timelineItems.map((item, i) => (
            <TimelineNode key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
