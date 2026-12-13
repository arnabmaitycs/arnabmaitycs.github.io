"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/content/site";

/** Fixed header: transparent over the green hero, solid once the page scrolls. */
export default function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (window.scrollY < 200) setActive(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className={`topbar${scrolled ? " solid" : ""}`}>
      <div className="wrap topbar-in">
        <a className="logo" href="#" aria-label={`${profile.name}, back to top`}>
          <span className="logo-mark">AM</span>
          <span className="logo-name">{profile.name}</span>
        </a>
        <nav className="nav" aria-label="Sections">
          {nav.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn btn-accent btn-sm" href={profile.cv} target="_blank" rel="noopener noreferrer">
          CV <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
