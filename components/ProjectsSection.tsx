"use client";

import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ExternalLink as LinkIcon, Github } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
const project1 = "/project-1.jpg";
const project2 = "/project-2.jpg";
const project3 = "/project-3.jpg";
const project4 = "/project-4.jpg";

const projects = [
  {
    title: "Compensation Management Platform",
    description:
      "A multi-tenant compensation management system with job grading, offers, market benchmarking, and AI-powered analytics using LangChain for compensation recommendations.",
    details:
      "Built a granular RBAC system with 70+ custom permission classes. Implemented JWT authentication, Celery/Redis async workflows, and AWS S3 integration. The LangChain-based AI module provides intelligent compensation recommendations based on market data.",
    image: project1,
    skills: ["Django", "PostgreSQL", "AWS S3", "Celery", "LangChain"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Digital Receipt Platform",
    description:
      "A paperless transaction platform spanning Web, Server, and Mobile — featuring email parsing, barcode scanning, receipt dashboards, and VPS-managed deployments.",
    details:
      "Designed a scalable Node.js backend with Express.js, Prisma ORM, and MySQL. The React Native mobile app features camera-based barcode scanning and real-time receipt dashboards with push notifications.",
    image: project2,
    skills: ["Node.js", "React Native", "Prisma", "MySQL", "Expo"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "SAP SuccessFactors Test Automation",
    description:
      "An end-to-end automated testing framework using Python and Selenium for the SAP SuccessFactors HCM suite, improving test coverage by 40% and reducing defect rates by 25%.",
    details:
      "Automated reporting using Google Sheets APIs for real-time QA metrics. The framework supports parallel test execution and integrates with CI/CD pipelines for continuous testing.",
    image: project3,
    skills: ["Python", "Selenium", "Google Sheets API", "Automation"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Full-Stack Client Solutions",
    description:
      "Delivered 50+ tailored web applications for global clients on Fiverr and Upwork — spanning e-commerce, dashboards, CMS platforms, and custom business tools.",
    details:
      "Projects ranged from simple landing pages to complex SaaS platforms with authentication, payment processing, and real-time features. Maintained a 5-star rating across 40+ clients.",
    image: project4,
    skills: ["React", "Next.js", "Express.js", "MongoDB", "TypeScript"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

const ProjectsSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  return (
    <section id="projects" className="mb-24 scroll-mt-24">
      <ScrollReveal>
        <div className="space-y-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group block rounded-lg overflow-hidden transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedProject(project)}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                background:
                  hoveredIndex === i
                    ? "hsl(var(--foreground) / 0.03)"
                    : "transparent",
                boxShadow:
                  hoveredIndex === i
                    ? "inset 0 1px 0 0 hsl(var(--foreground) / 0.05)"
                    : "none",
              }}
            >
              {/* Mobile: stacked card layout */}
              <div className="lg:hidden">
                <div className="relative w-full overflow-hidden aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    style={{ filter: "brightness(0.6) saturate(0.9)" }}
                  />
                  <div
                    className="absolute bottom-0 left-0 h-[2px] w-full"
                    style={{
                      background:
                        "linear-gradient(to right, hsl(var(--teal)), hsl(var(--teal) / 0.1))",
                    }}
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-semibold leading-snug tracking-tight text-slate-light">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                  <ul className="flex flex-wrap gap-2 mt-3">
                    {project.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-teal text-xs font-medium px-3 py-1 rounded-full border"
                        style={{
                          background: "hsl(var(--teal-dim) / 0.12)",
                          borderColor: "hsl(var(--teal-dim) / 0.25)",
                        }}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Desktop: cinematic overlay layout */}
              <div className="hidden lg:block relative w-full overflow-hidden aspect-[21/9]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
                  style={{
                    filter:
                      hoveredIndex === i
                        ? "brightness(0.55) saturate(1.1)"
                        : "brightness(0.35) saturate(0.7)",
                  }}
                />
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(to top, hsl(var(--navy)) 0%, hsl(var(--navy) / 0.7) 40%, transparent 100%)",
                  }}
                />
                <div
                  className="absolute bottom-0 left-0 h-[2px] transition-all duration-500 ease-out"
                  style={{
                    width: hoveredIndex === i ? "100%" : "0%",
                    background:
                      "linear-gradient(to right, hsl(var(--teal)), hsl(var(--teal) / 0.3))",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold leading-snug tracking-tight">
                        <span className="text-foreground group-hover:text-teal transition-colors duration-300">
                          {project.title}
                        </span>
                        <ExternalLink className="inline-block w-4 h-4 ml-2 mb-0.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 text-teal" />
                      </h3>
                      <p className="mt-2 text-sm text-slate-light leading-relaxed max-w-xl opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <ul className="flex flex-wrap gap-2 mt-3">
                    {project.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-teal text-xs font-medium px-3 py-1 rounded-full border transition-all duration-300"
                        style={{
                          background: "hsl(var(--teal-dim) / 0.12)",
                          borderColor: "hsl(var(--teal-dim) / 0.25)",
                        }}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Detail Modal */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-2xl bg-card border-border">
            <DialogTitle className="sr-only">{selectedProject?.title}</DialogTitle>
            {selectedProject && (
              <div>
                <div className="relative w-full overflow-hidden rounded-md aspect-video mb-4">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    style={{ filter: "brightness(0.7) saturate(1)" }}
                  />
                </div>
                <h3 className="text-xl font-semibold text-slate-light">{selectedProject.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {selectedProject.description}
                </p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {selectedProject.details}
                </p>
                <ul className="flex flex-wrap gap-2 mt-4">
                  {selectedProject.skills.map((skill) => (
                    <li
                      key={skill}
                      className="bg-teal-dim text-teal text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-4 mt-5">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="teal-link inline-flex items-center gap-1.5 text-sm font-medium"
                  >
                    <LinkIcon className="w-4 h-4" /> Live Demo
                  </a>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="teal-link inline-flex items-center gap-1.5 text-sm font-medium"
                  >
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </ScrollReveal>
    </section>
  );
};

export default ProjectsSection;
