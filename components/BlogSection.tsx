import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, x: -10 } as const,
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

const posts = [
  {
    title: "Building Scalable Multi-Tenant Systems with Django",
    date: "January 2025",
    description:
      "A deep dive into designing tenant isolation, custom RBAC, and async workflows for enterprise SaaS applications.",
    url: "#",
  },
  {
    title: "From Monolith to Microservices: Lessons Learned",
    date: "November 2024",
    description:
      "Practical takeaways from breaking down a monolithic Node.js app into Docker-based microservices.",
    url: "#",
  },
  {
    title: "Automating QA with Python and Selenium at Scale",
    date: "August 2024",
    description:
      "How I built an end-to-end test automation framework that increased coverage by 40% for SAP SuccessFactors.",
    url: "#",
  },
];

const BlogSection = () => (
  <section id="blog" className="mb-24 scroll-mt-24">
    <ScrollReveal>
      <motion.div
        className="space-y-2"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={stagger}
      >
        {posts.map((post, i) => (
          <motion.a
            key={i}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card-hover group block rounded-md p-5 -mx-5"
            variants={item}
            whileHover={{ x: 4, transition: { duration: 0.2 } }}
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground block mb-1">
              {post.date}
            </span>
            <h3 className="font-medium leading-snug">
              <span className="text-slate-light group-hover:text-teal transition-colors duration-200">
                {post.title}
              </span>
              <ExternalLink className="inline-block w-3.5 h-3.5 ml-1.5 mb-0.5 opacity-0 group-hover:opacity-100 transition-opacity text-teal" />
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {post.description}
            </p>
          </motion.a>
        ))}
      </motion.div>
    </ScrollReveal>
  </section>
);

export default BlogSection;
