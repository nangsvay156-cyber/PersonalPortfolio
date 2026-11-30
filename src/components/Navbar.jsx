import React, { useState } from "react";
import { Languages, Menu, X } from "lucide-react";

export default function Navbar({ lang, setLang, t }) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const ids = ["home", "about", "skills", "projects", "experience", "contact"];

  React.useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActiveSection(current.target.id);
    }, { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.2, 0.5, 1] });

    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="topbar">
      <a className="brand" href="#home"><span className="brand-mark">S</span><span>Somnang<span className="brand-accent">.</span></span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open} aria-controls="site-navigation">
        {open ? <X /> : <Menu />}
      </button>
      <nav id="site-navigation" className={open ? "nav-links open" : "nav-links"}>
        {t.nav.map((label, index) => (
          <a
            key={ids[index]}
            href={`#${ids[index]}`}
            className={activeSection === ids[index] ? "active" : ""}
            aria-current={activeSection === ids[index] ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <button className="language-btn" onClick={() => setLang(lang === "en" ? "km" : "en")}>
          <Languages size={16} /> {lang === "en" ? "ខ្មែរ" : "English"}
        </button>
      </nav>
    </header>
  );
}
