import { Github, Linkedin, Mail, Globe } from "lucide-react";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/thisiskhizar" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/thisiskhizar" },
  { icon: Mail, label: "Email", href: "mailto:khizar.ofc@gmail.com" },
  { icon: Globe, label: "Portfolio", href: "https://khizar.site" },
];

const SocialIcons = () => (
  <ul className="flex items-center gap-5 mt-8" aria-label="Social media">
    {socials.map(({ icon: Icon, label, href }) => (
      <li key={label}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="block text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          <Icon className="w-6 h-6" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialIcons;
