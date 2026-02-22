"use client";
import AboutSection from "@/components/AboutSection";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import ExperienceSection from "@/components/ExperienceSection";
import FooterSection from "@/components/FooterSection";
import LoadingScreen from "@/components/LoadingScreen";
import MobileStickyNav from "@/components/MobileStickyNav";
import Navigation from "@/components/Navigation";
import ProjectsSection from "@/components/ProjectsSection";
import SocialIcons from "@/components/SocialIcons";
import TestimonialsSection from "@/components/TestimonialsSection";
import { Contact } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const sections = [
  "about",
  "experience",
  "projects",
  "testimonials",
  "blog",
  "contact",
];

export default function Index() {
  const [activeSection, setActiveSection] = useState("about");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [loading, setLoading] = useState(true);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <MobileStickyNav activeSection={activeSection} />
      <div className="relative min-h-screen bg-background">
        {/* Spotlight gradient */}
        <div
          className="spotlight"
          style={{
            background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(29, 78, 216, 0.15), transparent 80%)`,
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0 lg:flex lg:justify-between lg:gap-4">
          {/* Left sidebar */}
          <header className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-1/2 lg:max-w-md lg:flex-col lg:justify-between lg:py-24">
            <div className="fade-up">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Muhammad Khizar
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-light">
                Full Stack Developer
              </h2>
              <p className="mt-4 max-w-xs text-muted-foreground leading-relaxed">
                I build end-to-end web applications and scalable software
                solutions.
              </p>

              <div className="mt-16">
                <Navigation activeSection={activeSection} />
              </div>
            </div>

            <div className="fade-up fade-up-delay-2">
              <SocialIcons />
            </div>
          </header>

          {/* Right content */}
          <main className="pt-24 lg:w-1/2 lg:py-24">
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <TestimonialsSection />
            <BlogSection />
            <ContactSection />
            <FooterSection />
          </main>
        </div>
      </div>
    </>
  );
}
