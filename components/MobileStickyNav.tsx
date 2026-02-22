"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sectionLabels: Record<string, string> = {
  about: "About",
  experience: "Experience",
  projects: "Projects",
  testimonials: "Testimonials",
  blog: "Blog",
  contact: "Contact",
};

interface MobileStickyNavProps {
  activeSection: string;
}

const MobileStickyNav = ({ activeSection }: MobileStickyNavProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed top-0 left-0 right-0 z-50 lg:hidden"
          style={{
            background: "hsl(var(--background) / 0.75)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid hsl(var(--navy-lighter) / 0.3)",
          }}
        >
          <div className="px-6 py-3">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeSection}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="section-heading mb-0"
              >
                {sectionLabels[activeSection] || activeSection}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileStickyNav;
