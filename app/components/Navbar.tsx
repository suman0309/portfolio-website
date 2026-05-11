"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", href: "#hero", id: "nav-about" },
  { label: "Experience", href: "#experience", id: "nav-experience" },
  { label: "Projects", href: "#projects", id: "nav-projects" },
  { label: "Contact", href: "#contact", id: "nav-contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section detection
      const sections = ["hero", "experience", "projects", "contact"];
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 150) {
          setActive(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: scrolled ? "rgba(2,4,9,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,245,255,0.1)" : "none",
        boxShadow: scrolled ? "0 4px 30px rgba(0,245,255,0.05)" : "none",
        transition: "all 0.4s ease",
      }}
    >
      {/* Top scan line */}
      {scrolled && (
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(0,245,255,0.5), rgba(123,47,255,0.5), transparent)" }}
        />
      )}

      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#hero"
          className="flex items-center gap-3"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          id="nav-logo"
        >
          {/* Hexagon logo */}
          <div className="relative w-9 h-9 flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #7B2FFF, #00F5FF)",
              clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}
          >
            <span style={{ fontFamily: "var(--font-display)", fontSize: "0.7rem", fontWeight: 900, color: "#fff", letterSpacing: "-0.05em" }}>SM</span>
          </div>
          <div>
            <span
              className="font-bold text-sm tracking-widest"
              style={{ fontFamily: "var(--font-display)", color: "#E8F4FF", letterSpacing: "0.1em" }}
            >
              SUMAN<span style={{ color: "#00F5FF" }}>.</span>
            </span>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.5rem", color: "var(--text-dim)", letterSpacing: "0.2em" }}>
              DEV·PORTFOLIO
            </div>
          </div>
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              id={link.id}
              href={link.href}
              className="nav-link"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
              style={{
                color: active === link.href.replace("#", "") ? "#00F5FF" : undefined,
              }}
            >
              <span style={{ color: "var(--text-dim)", marginRight: 4 }}>0{i + 1}.</span>
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* CTA + System Status */}
        <div className="hidden md:flex items-center gap-4">
          {/* System status */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded"
            style={{ background: "rgba(0,255,136,0.05)", border: "1px solid rgba(0,255,136,0.15)" }}>
            <motion.div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#00FF88" }}
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: "#00FF88", letterSpacing: "0.15em" }}>
              SYS_ONLINE
            </span>
          </div>

          <motion.a
            id="nav-resume"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: "8px 20px", fontSize: "0.65rem" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="7,10 12,15 17,10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              RESUME
            </span>
          </motion.a>
        </div>

        {/* Burger */}
        <button
          id="nav-burger"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block h-px w-6 rounded-full"
              style={{ background: "linear-gradient(90deg, #00F5FF, #7B2FFF)" }}
              animate={
                menuOpen
                  ? i === 0 ? { rotate: 45, y: 8 }
                  : i === 1 ? { opacity: 0, scaleX: 0 }
                  : { rotate: -45, y: -8 }
                  : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
              }
              transition={{ duration: 0.25 }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t"
            style={{ background: "rgba(2,4,9,0.97)", borderColor: "rgba(0,245,255,0.1)" }}
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="nav-link text-base"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                className="btn-primary text-center"
                style={{ fontSize: "0.7rem", padding: "10px 20px" }}
                onClick={() => setMenuOpen(false)}
              >
                <span>DOWNLOAD_RESUME</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
