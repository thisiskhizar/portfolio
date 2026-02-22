import { ExternalLink } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const experiences = [
  {
    period: "Aug, 25 — Present",
    title: "Software Engineer",
    company: "The Talent Games (Engage Consulting)",
    description:
      "Built and scaled a multi-tenant compensation management backend using Django, DRF, and PostgreSQL. Implemented a granular RBAC system with 70+ custom permission classes. Developed production-grade services with JWT auth, Celery/Redis async workflows, AWS S3, and LangChain-based AI insights.",
    skills: ["Django", "PostgreSQL", "AWS", "Celery", "LangChain"],
  },
  {
    period: "Feb, 25 — Aug, 25",
    title: "Full Stack Developer",
    company: "Making Big Inc.",
    description:
      "Led full-cycle development of a digital receipt & paperless transaction platform across Web, Server, and Mobile. Designed a scalable Node.js backend with Express.js, Prisma, and MySQL. Developed a React Native & Expo mobile app with receipt dashboards and camera-based scanning.",
    skills: ["Node.js", "React Native", "Express.js", "Prisma", "MySQL"],
  },
  {
    period: "Jan, 22 — Feb, 25",
    title: "Full Stack Developer",
    company: "Freelance (Fiverr/Upwork)",
    description:
      "Delivered 50+ full-stack web development solutions to global clients using React.js, Node.js, and Express.js. Optimized front-end and back-end performance, enhancing user experience and application efficiency. Received consistent positive feedback for tailored, high-quality solutions.",
    skills: ["React", "Node.js", "Express.js", "TypeScript", "MongoDB"],
  },
  {
    period: "May, 24 — June, 24",
    title: "Python Developer",
    company: "Net2Apps",
    description:
      "Engineered an end-to-end test automation framework using Python and Selenium, increasing test coverage by 40% for the SAP SuccessFactors HCM platform. Developed automated reporting using Python Google Sheets APIs for real-time QA metrics.",
    skills: ["Python", "Selenium", "Google APIs", "Automation"],
  },
  {
    period: "July, 23 — Aug, 23",
    title: "Backend Developer",
    company: "BitsPro",
    description:
      "Implemented end-to-end backend services using FastAPI, Django, and PostgreSQL, developing RESTful APIs, relational data models, and deploying services in a Dockerized microservices environment.",
    skills: ["FastAPI", "Django", "PostgreSQL", "Docker"],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="mb-24 scroll-mt-24">
    <ScrollReveal>
      <div className="space-y-2">
        {experiences.map((exp, i) => (
          <a
            key={i}
            href="#"
            className="card-hover group block rounded-md p-5 -mx-5 lg:grid lg:grid-cols-[140px_1fr] lg:gap-4"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mt-1 block mb-2 lg:mb-0">
              {exp.period}
            </span>
            <div>
              <h3 className="font-medium leading-snug">
                <span className="text-slate-light group-hover:text-teal transition-colors duration-200">
                  {exp.title} · {exp.company}
                </span>
                <ExternalLink className="inline-block w-3.5 h-3.5 ml-1.5 mb-0.5 opacity-0 group-hover:opacity-100 transition-opacity text-teal" />
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {exp.description}
              </p>
              <ul className="flex flex-wrap gap-2 mt-3">
                {exp.skills.map((skill) => (
                  <li
                    key={skill}
                    className="bg-teal-dim text-teal text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </a>
        ))}
      </div>
      <a
        href="/resume.pdf"
        target="_blank"
        download
        className="teal-link inline-flex items-center gap-1 mt-8 text-sm font-semibold group"
      >
        Download Résumé
        <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </ScrollReveal>
  </section>
);

export default ExperienceSection;
