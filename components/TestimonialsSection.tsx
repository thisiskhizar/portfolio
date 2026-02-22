"use client";

import { Quote } from "lucide-react";
import { motion } from "framer-motion";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 30, scale: 0.97 } as const,
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CEO, TechStart Inc",
    quote:
      "Khizar delivered a complex web application ahead of schedule. His attention to detail and communication throughout the project were exceptional.",
  },
  {
    name: "James Rodriguez",
    role: "Product Manager, MakingBig",
    quote:
      "Working with Khizar was a seamless experience. He understood our vision and translated it into a polished, production-ready platform.",
  },
  {
    name: "Emily Chen",
    role: "Founder, DesignFlow",
    quote:
      "One of the most reliable developers I've worked with on Upwork. Khizar consistently goes above and beyond to ensure quality delivery.",
  },
  {
    name: "Ahmed Hassan",
    role: "CTO, Net2Apps",
    quote:
      "Khizar's automation framework saved us countless hours. His Python and testing expertise made a real impact on our QA pipeline.",
  },
];

const TestimonialsSection = () => (
  <section id="testimonials" className="mb-24 scroll-mt-24">
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={stagger}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            variants={cardVariant}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="rounded-lg p-5 transition-shadow duration-300 hover:shadow-lg"
            style={{
              background: "hsl(var(--foreground) / 0.03)",
              border: "1px solid hsl(var(--foreground) / 0.05)",
            }}
          >
            <Quote
              className="w-5 h-5 mb-3"
              style={{ color: "hsl(var(--teal) / 0.5)" }}
            />
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              "{t.quote}"
            </p>
            <div>
              <p className="text-sm font-medium text-slate-light">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </section>
);

export default TestimonialsSection;
