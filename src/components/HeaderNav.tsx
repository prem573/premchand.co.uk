"use client";

import { useEffect, useState } from "react";
import { CAREER_STOPS } from "@/data/portfolio";

interface HeaderNavProps {
  activeStop: number;
  onSelectStop: (idx: number) => void;
}

const NAV_ITEMS = [
  { id: "journey", label: "Journey" },
  { id: "posts", label: "Builds" },
  { id: "now", label: "Now" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function HeaderNav({ activeStop, onSelectStop }: HeaderNavProps) {
  const [activeNav, setActiveNav] = useState("journey");

  useEffect(() => {
    const updateNavSpy = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveNav("contact");
        return;
      }
      const probe = window.innerHeight * 0.35;
      let current = "journey";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= probe) {
          current = item.id;
        }
      }
      setActiveNav(current);
    };

    window.addEventListener("scroll", updateNavSpy, { passive: true });
    window.addEventListener("resize", updateNavSpy);
    updateNavSpy();
    return () => {
      window.removeEventListener("scroll", updateNavSpy);
      window.removeEventListener("resize", updateNavSpy);
    };
  }, []);

  return (
    <header className="top">
      <a className="brand" href="#journey" aria-label="Premchand Dasari home">
        <svg className="brand-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 3h16v12.5L12 21l-8-5.5V3z"
            stroke="#fff500"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 15V7.6h3.4c1.6 0 2.6.85 2.6 2.25 0 1.4-1 2.25-2.6 2.25h-1.8V15H9.2zm1.6-4.25h1.6c.75 0 1.2-.35 1.2-.9s-.45-.9-1.2-.9h-1.6v1.8z"
            fill="#fff500"
          />
        </svg>
        <span>premchand</span>
      </a>

      <div className="progress-ticks" id="top-progress" aria-label="Journey progress">
        <button
          type="button"
          data-stop="0"
          className={activeStop === 0 ? "active" : ""}
          aria-label="Overview"
          onClick={() => onSelectStop(0)}
        >
          <i />
        </button>
        {CAREER_STOPS.map((stop) => (
          <button
            key={stop.id}
            type="button"
            data-stop={stop.id}
            className={activeStop === stop.id ? "active" : ""}
            aria-label={stop.label}
            onClick={() => onSelectStop(stop.id)}
          >
            <i />
          </button>
        ))}
      </div>

      <nav className="pill-nav" aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeNav === item.id ? "active" : ""}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
