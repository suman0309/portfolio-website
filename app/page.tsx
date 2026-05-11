"use client";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import SpiderWebSidebar from "./components/SpiderWebSidebar";
import CyberWebTracker from "./components/CyberWebTracker";
import ParticleField from "./components/ParticleField";

export default function Home() {
  return (
    <>
      {/* Ambient particle field */}
      <ParticleField />

      {/* Left: email + socials sidebar */}
      <SpiderWebSidebar />

      {/* Right: section scroll tracker */}
      <CyberWebTracker />

      <Navbar />
      <main className="xl:pl-16 xl:pr-16">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  );
}
