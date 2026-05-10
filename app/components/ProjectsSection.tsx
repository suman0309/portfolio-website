"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: "agrimate",
    num: "01",
    title: "Agrimate",
    subtitle: "AI-Powered Agriculture Platform",
    description:
      "An end-to-end smart agriculture platform that uses AI/ML to detect crop diseases from images, predict yield based on soil & weather data, and provide multilingual farmer advisory. Built as SIH Internal Hackathon finalist project.",
    tags: ["Next.js", "Python", "TensorFlow", "MongoDB", "Tailwind CSS", "Flask"],
    link: "https://github.com/SumanMondal06",
    highlight: "SIH Finalist",
    highlightColor: "#7b2fbe",
    accentColor: "#00f5ff",
    direction: "right" as const,
    icon: "🌾",
  },
  {
    id: "zerohunger",
    num: "02",
    title: "Zero Hunger",
    subtitle: "UN SDG Goal 2 Platform",
    description:
      "A full-stack platform aligned with UN SDG Goal 2 (Zero Hunger) connecting food donors with NGOs and individuals in need. Features real-time logistics, surplus food mapping, and impact dashboards.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Google Maps API"],
    link: "https://github.com/SumanMondal06",
    highlight: "UN SDG #2",
    highlightColor: "#22c55e",
    accentColor: "#22c55e",
    direction: "left" as const,
    icon: "🌍",
  },
  {
    id: "croppredict",
    num: "03",
    title: "Crop Yield Predictor",
    subtitle: "ML-Driven Agricultural Analytics",
    description:
      "A machine learning model that predicts crop yield based on historical weather patterns, soil composition, and regional agricultural data. Includes an interactive dashboard with data visualizations and recommendations.",
    tags: ["Python", "scikit-learn", "Pandas", "NumPy", "Streamlit", "Matplotlib"],
    link: "https://github.com/SumanMondal06",
    highlight: "ML Model",
    highlightColor: "#f59e0b",
    accentColor: "#f59e0b",
    direction: "up" as const,
    icon: "📊",
  },
];

/* ── Tag ─── */
function Tag({ label, color }: { label: string; color: string }) {
  return (
    <motion.span
      className="tech-tag"
      whileHover={{ scale: 1.08, y: -2 }}
      style={{
        background: `${color}11`,
        borderColor: `${color}33`,
        color: color,
      }}
    >
      {label}
    </motion.span>
  );
}

/* ── Project Card ─── */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const directionMap = {
    right: { x: 60, y: 0 },
    left: { x: -60, y: 0 },
    up: { x: 0, y: 50 },
  };

  const initial = directionMap[project.direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...initial }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.12,
      }}
    >
      <motion.div
        className="project-card group cursor-pointer"
        whileHover={{
          rotateX: -3,
          rotateY: project.direction === "right" ? 3 : project.direction === "left" ? -3 : 0,
          borderColor: `${project.accentColor}44`,
          scale: 1.01,
        }}
        transition={{ duration: 0.3 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Header */}
        <div
          className="relative p-6 pb-4"
          style={{
            background: `linear-gradient(135deg, ${project.accentColor}08 0%, transparent 60%)`,
          }}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{project.icon}</span>
              <div>
                <p
                  className="text-xs font-mono mb-1"
                  style={{ color: project.accentColor, opacity: 0.7 }}
                >
                  {project.num}
                </p>
                <h3
                  className="text-xl font-bold leading-none"
                  style={{ fontFamily: "var(--font-space), sans-serif", color: "#e8e8e8" }}
                >
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Badge */}
            <span
              className="text-xs font-medium px-2.5 py-1 rounded-full shrink-0 mt-1"
              style={{
                background: `${project.highlightColor}22`,
                color: project.highlightColor,
                border: `1px solid ${project.highlightColor}44`,
              }}
            >
              {project.highlight}
            </span>
          </div>

          <p className="text-xs mb-3 font-medium" style={{ color: project.accentColor }}>
            {project.subtitle}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#666680" }}>
            {project.description}
          </p>
        </div>

        {/* Footer */}
        <div
          className="px-6 pb-5 pt-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
        >
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag, i) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + i * 0.04 }}
              >
                <Tag label={tag} color={project.accentColor} />
              </motion.div>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-medium transition-colors"
              style={{ color: "#444460" }}
              whileHover={{ color: project.accentColor, x: 2 }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              View Code
            </motion.a>

            <motion.div
              className="ml-auto flex items-center gap-1.5 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ color: project.accentColor }}
            >
              Explore
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Glow on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"
          style={{
            boxShadow: `0 0 40px ${project.accentColor}18, inset 0 0 40px ${project.accentColor}04`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/* ── Projects Section ─── */
export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 80% 50%, rgba(0,245,255,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="section-label mb-4">03 — Work</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2
              className="text-4xl sm:text-5xl font-bold"
              style={{ fontFamily: "var(--font-space), sans-serif", color: "#e8e8e8" }}
            >
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-sm max-w-xs" style={{ color: "#444460" }}>
              Things I&apos;ve built while solving real-world problems with AI & code.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Skills footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 glass rounded-2xl p-8"
        >
          <p className="section-label mb-6">Tech Arsenal</p>
          <div className="flex flex-wrap gap-2">
            {[
              "Java", "C", "C++", "JavaScript", "SQL",
              "React", "Next.js", "Tailwind CSS", "Node.js",
              "Python", "TensorFlow", "scikit-learn",
              "MongoDB", "MySQL", "Git", "HTML5", "CSS3",
            ].map((skill, i) => (
              <motion.span
                key={skill}
                className="tech-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ scale: 1.1 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
