interface NavigationProps {
  activeSection: string;
}

const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "testimonials", label: "Testimonials" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

const Navigation = ({ activeSection }: NavigationProps) => (
  <nav className="hidden lg:block" aria-label="In-page jump links">
    <ul className="flex flex-col gap-4">
      {navItems.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`} className="group flex items-center gap-4 py-1">
            <span
              className={`nav-indicator ${activeSection === id ? "nav-indicator-active" : ""}`}
            />
            <span
              className={`text-xs font-bold uppercase tracking-widest transition-colors duration-200 ${
                activeSection === id
                  ? "text-slate-light"
                  : "text-muted-foreground group-hover:text-foreground"
              }`}
            >
              {label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

export default Navigation;
