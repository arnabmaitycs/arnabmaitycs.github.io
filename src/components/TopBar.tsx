"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/content/site";

/** Sticky header; underlines the section currently in view. */
export default function TopBar() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 200) setActive(null);
    };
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
    <header className="topbar">
      <div className="wrap topbar-in">
        <a className="brand" href="#">
          {profile.name}
        </a>
        <nav className="nav" aria-label="Sections">
          {nav.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          ))}
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="nav-cv">
            CV (PDF)
          </a>
        </nav>
      </div>
    </header>
  );
}
