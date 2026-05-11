"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const timelineItems = [
  {
    year: "2024 — Present",
    title: "B.Tech Computer Science & Engineering",
    org: "KIIT University, Bhubaneswar",
    badge: "9.02 CGPA",
    badgeColor: "#FFD700",
    description:
      "Pursuing rigorous CSE coursework with focus on Data Structures, Algorithms, AI/ML, and Full-Stack Development. Consistently maintaining top academic performance.",
    icon: "🎓",
    side: "left",
    skills: ["DSA", "Algorithms", "AI/ML", "System Design"],
  },
  {
    year: "Apr 2025",
    title: "Hackfest 2025 Participant",
    org: "IIT (ISM) Dhanbad",
    badge: "Hackathon",
    badgeColor: "#00F5FF",
    description:
      "Competed at one of India's premier hackathons at IIT ISM Dhanbad, building innovative solutions under 24-hour pressure alongside teams from top institutions.",
    icon: "⚡",
    side: "right",
    skills: ["Problem Solving", "Teamwork", "Rapid Prototyping"],
  },
  {
    year: "2024",
    title: "SIH Internal Hackathon — Finalist",
    org: "Smart India Hackathon",
    badge: "Finalist",
    badgeColor: "#7B2FFF",
    description:
      "Selected as finalist for Agrimate — an AI-powered agriculture management platform addressing crop disease detection, yield prediction, and farmer advisory systems.",
    icon: "🏆",
    side: "left",
    skills: ["TensorFlow", "Flask", "MongoDB", "Next.js"],
  },
  {
    year: "2024",
    title: "4× Meta Certified Developer",
    org: "Meta / Coursera",
    badge: "Certified",
    badgeColor: "#00FF88",
    description:
      "Completed four Meta professional certifications: Introduction to JavaScript, HTML & CSS in Depth, React Basics, and Version Control.",
    icon: "📜",
    side: "right",
    skills: ["JavaScript", "React", "HTML/CSS", "Git"],
  },
];

/* ── Timeline Card ─── */
function TimelineCard({ item, index }: { item: (typeof timelineItems)[0]; index: number }) {
  const isLeft = item.side === "left";

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      className={`relative flex w-full mb-16 ${isLeft ? "justify-start" : "justify-end"}`}
      style={{
        paddingLeft: isLeft ? "0" : "calc(50% + 2rem)",
        paddingRight: isLeft ? "calc(50% + 2rem)" : "0",
      }}
    >
      <motion.div
        className="cyber-card p-6 w-full max-w-sm group relative overflow-hidden"
        whileHover={{ scale: 1.02, y: -4 }}
        style={{ borderColor: `${item.badgeColor}30` }}
      >
        {/* Top glow line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${item.badgeColor}, transparent)` }}
        />

        {/* Corner accent */}
        <div
          className="absolute top-0 right-0 w-16 h-16 opacity-10"
          style={{
            background: `radial-gradient(circle at top right, ${item.badgeColor}, transparent 60%)`,
          }}
        />

        {/* Icon + Badge row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded flex items-center justify-center text-xl"
              style={{
                background: `${item.badgeColor}15`,
                border: `1px solid ${item.badgeColor}30`,
              }}
            >
              {item.icon}
            </div>
            <span
              className="px-2.5 py-0.5 rounded text-xs font-bold"
              style={{
                background: `${item.badgeColor}15`,
                border: `1px solid ${item.badgeColor}40`,
                color: item.badgeColor,
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.08em",
              }}
            >
              {item.badge}
            </span>
          </div>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.58rem",
              color: "var(--text-dim)",
              letterSpacing: "0.1em",
            }}
          >
            {item.year}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-bold mb-1 leading-tight"
          style={{ fontFamily: "var(--font-display)", color: "#E8F4FF", fontSize: "0.9rem" }}
        >
          {item.title}
        </h3>
        <p
          className="text-xs font-semibold mb-3"
          style={{ color: item.badgeColor, fontFamily: "var(--font-mono)", letterSpacing: "0.06em" }}
        >
          {item.org}
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
          {item.description}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5">
          {item.skills.map((s) => (
            <span key={s} className="tech-tag" style={{ fontSize: "0.55rem", padding: "2px 8px" }}>
              {s}
            </span>
          ))}
        </div>

        {/* Hover scan */}
        <motion.div
          className="absolute left-0 right-0 h-px opacity-0 group-hover:opacity-100"
          style={{ background: `linear-gradient(90deg, transparent, ${item.badgeColor}, transparent)` }}
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Center dot */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 + 0.3, type: "spring", stiffness: 400 }}
        className="absolute top-6 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center"
        style={{ width: 20, height: 20 }}
      >
        <div
          className="w-4 h-4 rounded-full"
          style={{
            background: item.badgeColor,
            boxShadow: `0 0 12px ${item.badgeColor}, 0 0 30px ${item.badgeColor}55`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/* ── Section ─── */
export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 80%", "end 20%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 60, damping: 25 });

  return (
    <section
      id="experience"
      className="relative py-32 overflow-hidden"
      ref={sectionRef}
      style={{ background: "var(--bg-deep)" }}
    >
      {/* Cyber grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orb */}
      <div className="glow-orb glow-orb-purple absolute" style={{ width: 600, height: 600, top: "20%", right: "-20%" }} />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <p className="section-label mb-4">&gt; 02_JOURNEY.LOG</p>
          <h2
            className="text-4xl sm:text-5xl font-bold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span style={{ color: "#E8F4FF" }}>Experience &{" "}</span>
            <span
              style={{
                background: "linear-gradient(135deg, #00F5FF, #7B2FFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Achievements
            </span>
          </h2>
          <div className="mt-4 mx-auto" style={{ width: 60, height: 1, background: "linear-gradient(90deg, transparent, #00F5FF, transparent)" }} />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Scroll fill line */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "rgba(0,245,255,0.08)" }}
          >
            <motion.div
              className="absolute top-0 left-0 w-full origin-top"
              style={{
                scaleY,
                height: "100%",
                background: "linear-gradient(to bottom, #00F5FF, #7B2FFF, #FF006E)",
                boxShadow: "0 0 8px rgba(0,245,255,0.5)",
              }}
            />
          </div>

          {timelineItems.map((item, i) => (
            <TimelineCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
