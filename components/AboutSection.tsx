import ScrollReveal from "@/components/ScrollReveal";

const AboutSection = () => (
  <section id="about" className="mb-24 scroll-mt-24">
    <ScrollReveal>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>
          I'm a Full Stack Developer with over 2 years of hands-on experience
          building end-to-end web applications and scalable software solutions
          using <span className="text-slate-light">JavaScript</span> and{" "}
          <span className="text-slate-light">Python</span>.
        </p>
        <p>
          I have a degree in Computer Systems Engineering, and I've worked on a
          wide range of projects — helping{" "}
          <span className="text-slate-light">startups</span>,{" "}
          <span className="text-slate-light">small businesses</span>, and
          individuals bring their ideas to life. So far, I've delivered{" "}
          <span className="text-slate-light">50+ projects</span> for{" "}
          <span className="text-slate-light">40+ clients</span>, each one
          tailored to fit their specific needs.
        </p>
        <p>
          I specialize in designing and building both server-side and
          client-side solutions using modern technologies like{" "}
          <span className="teal-link cursor-pointer">React.js</span>,{" "}
          <span className="teal-link cursor-pointer">Next.js</span>,{" "}
          <span className="teal-link cursor-pointer">Node.js</span>,{" "}
          <span className="teal-link cursor-pointer">Django</span>, and{" "}
          <span className="teal-link cursor-pointer">FastAPI</span>. At the
          core, I enjoy creating apps that feel great to use and actually solve
          problems — for both end-users and the businesses behind them.
        </p>
      </div>
    </ScrollReveal>
  </section>
);

export default AboutSection;
