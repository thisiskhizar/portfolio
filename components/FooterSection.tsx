import ScrollReveal from "@/components/ScrollReveal";

const FooterSection = () => (
  <footer className="pb-16 text-sm text-muted-foreground leading-relaxed">
    <ScrollReveal>
      <p>
        Designed and built by me using{" "}
        <span className="text-slate-light">Next.js</span> and{" "}
        <span className="text-slate-light">Tailwind CSS</span>, with a little help from{" "}
        <span className="text-slate-light">Cursor</span>.{" "}
        Heavily inspired by{" "}
        <a
          href="https://brittanychiang.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-light hover:underline"
        >
          brittanychiang.com
        </a>.
      </p>
    </ScrollReveal>
  </footer>
);

export default FooterSection;