"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: "agrimate",
    num: "01",
    title: "AGRIMATE",
    subtitle: "AI-Powered Agriculture Platform",
    description:
      "End-to-end smart agriculture platform using AI/ML to detect crop diseases, predict yield, and provide multilingual farmer advisory. SIH Internal Hackathon finalist.",
    tags: ["Next.js", "Python", "TensorFlow", "MongoDB", "Flask"],
    link: "https://github.com/suman0309",
    badge: "SIH Finalist",
    badgeColor: "#7B2FFF",
    accentColor: "#00F5FF",
    icon: "🌾",
    featured: true,
  },
  {
    id: "zerohunger",
    num: "02",
    title: "ZERO HUNGER",
    subtitle: "UN SDG Goal 2 Platform",
    description:
      "Full-stack platform connecting food donors with NGOs and individuals in need. Features real-time logistics, surplus food mapping, and impact dashboards aligned with UN SDG Goal 2.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Maps API"],
    link: "https://github.com/suman0309",
    badge: "UN SDG #2",
    badgeColor: "#00FF88",
    accentColor: "#7B2FFF",
    icon: "🌍",
    featured: false,
  },
  {
    id: "croppredict",
    num: "03",
    title: "CROP PREDICTOR",
    subtitle: "ML-Driven Agricultural Analytics",
    description:
      "Machine learning model predicting crop yield based on historical weather patterns, soil data, and regional agricultural analytics with an interactive visualization dashboard.",
    tags: ["Python", "scikit-learn", "Pandas", "Streamlit", "Matplotlib"],
    link: "https://github.com/suman0309",
    badge: "ML Model",
    badgeColor: "#FF006E",
    accentColor: "#FFD700",
    icon: "📊",
    featured: false,
  },
];

const allSkills = [
  { name: "Java", level: 85 }, { name: "JavaScript", level: 90 }, { name: "Python", level: 80 },
  { name: "React", level: 88 }, { name: "Next.js", level: 85 }, { name: "Node.js", level: 80 },
  { name: "TensorFlow", level: 70 }, { name: "MongoDB", level: 78 }, { name: "SQL", level: 75 },
  { name: "Git", level: 88 }, { name: "C++", level: 75 }, { name: "TypeScript", level: 82 },
];

/* ── Project Card ─── */
function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
      className="cyber-card group h-full flex flex-col relative overflow-hidden cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -8, scale: 1.01 }}
    >
      {/* Accent top bar */}
      <motion.div
        className="h-1 w-full absolute top-0 left-0"
        style={{ background: `linear-gradient(90deg, ${project.accentColor}, ${project.badgeColor})` }}
        animate={{ opacity: hovered ? 1 : 0.6 }}
      />

      {/* BG glow on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at 50% 0%, ${project.accentColor}08 0%, transparent 70%)`,
            }}
          />
        )}
      </AnimatePresence>

      <div className="p-6 pt-7 flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded text-2xl flex items-center justify-center"
              style={{
                background: `${project.accentColor}10`,
                border: `1px solid ${project.accentColor}30`,
              }}
            >
              {project.icon}
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.55rem",
                  color: project.accentColor,
                  letterSpacing: "0.15em",
                }}
              >
                {project.num} / PROJECT
              </p>
              <h3
                className="font-bold leading-none"
                style={{ fontFamily: "var(--font-display)", color: "#E8F4FF", fontSize: "1rem" }}
              >
                {project.title}
              </h3>
            </div>
          </div>
          <span
            className="text-xs font-bold px-2.5 py-1 rounded shrink-0"
            style={{
              background: `${project.badgeColor}12`,
              color: project.badgeColor,
              border: `1px solid ${project.badgeColor}35`,
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.08em",
            }}
          >
            {project.badge}
          </span>
        </div>

        <p
          className="text-xs font-semibold mb-2"
          style={{ color: project.accentColor, fontFamily: "var(--font-mono)", letterSpacing: "0.06em" }}
        >
          &gt; {project.subtitle}
        </p>
        <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-muted)" }}>
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-4 mb-4">
          {project.tags.map((tag, i) => (
            <motion.span
              key={tag}
              className="tech-tag"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 + i * 0.05 }}
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between pt-4"
          style={{ borderTop: "1px solid rgba(0,245,255,0.08)" }}
        >
          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2"
            style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.08em", textDecoration: "none" }}
            whileHover={{ color: "#00F5FF", x: 3 }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            VIEW_CODE
          </motion.a>

          <motion.div
            className="flex items-center gap-1"
            style={{ color: project.accentColor, fontFamily: "var(--font-mono)", fontSize: "0.6rem", opacity: 0 }}
            animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -5 }}
          >
            OPEN_PROJECT
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Skill Bar ─── */
function SkillBar({ name, level, i }: { name: string; level: number; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.04 }}
      className="flex items-center gap-3"
    >
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.65rem",
          color: "var(--text-muted)",
          width: 90,
          flexShrink: 0,
          letterSpacing: "0.06em",
        }}
      >
        {name}
      </span>
      <div className="flex-1 cyber-progress">
        <motion.div
          className="cyber-progress-fill"
          style={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
        />
      </div>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.6rem",
          color: "#00F5FF",
          width: 32,
          textAlign: "right",
        }}
      >
        {level}%
      </span>
    </motion.div>
  );
}

/* ── Projects Section ─── */
export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-32 overflow-hidden"
      style={{ background: "var(--bg-void)" }}
    >
      {/* Background decorations */}
      <div className="glow-orb glow-orb-cyan absolute" style={{ width: 500, height: 500, top: "5%", left: "-10%", opacity: 0.6 }} />
      <div className="glow-orb glow-orb-pink absolute" style={{ width: 400, height: 400, bottom: "10%", right: "-10%", opacity: 0.5 }} />

      {/* Cyber grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(0,245,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.02) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="section-label mb-4">&gt; 03_PROJECTS.SYS</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-5xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
              <span style={{ color: "#E8F4FF" }}>Featured{" "}</span>
              <span
                style={{
                  background: "linear-gradient(135deg, #00F5FF, #FF006E)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Projects
              </span>
            </h2>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)", maxWidth: 220, letterSpacing: "0.05em" }}>
              Real-world problems solved with AI & engineering.
            </p>
          </div>
          <div className="mt-4" style={{ width: 80, height: 1, background: "linear-gradient(90deg, #00F5FF, transparent)" }} />
        </motion.div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="cyber-card p-8"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-2 rounded-full" style={{ background: "#00F5FF", boxShadow: "0 0 8px #00F5FF" }} />
            <p className="section-label">&gt; TECH_ARSENAL.DAT</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {allSkills.map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={s.level} i={i} />
            ))}
          </div>

          <div className="mt-8 pt-6 flex flex-wrap gap-2" style={{ borderTop: "1px solid rgba(0,245,255,0.08)" }}>
            {["HTML5", "CSS3", "Tailwind CSS", "Express", "scikit-learn", "Pandas", "MySQL", "Docker"].map((s, i) => (
              <motion.span
                key={s}
                className="tech-tag"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.1 }}
              >
                {s}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
