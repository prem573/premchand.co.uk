"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { PROJECT_FILTERS, PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  const [filter, setFilter] = useState("all");
  const [hoverKey, setHoverKey] = useState<string | null>(null);
  const fswRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  const activePillKey = hoverKey ?? filter;

  useLayoutEffect(() => {
    const container = fswRef.current;
    const pill = pillRef.current;
    if (!container || !pill) return;

    const updatePill = () => {
      const btn = container.querySelector<HTMLButtonElement>(`button[data-filter="${activePillKey}"]`);
      if (btn) {
        pill.style.width = `${btn.offsetWidth}px`;
        pill.style.transform = `translateX(${btn.offsetLeft}px)`;
      }
    };

    updatePill();
    const ro = new ResizeObserver(updatePill);
    ro.observe(container);
    return () => ro.disconnect();
  }, [activePillKey]);

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <section className="band pad" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="projects-head">
          <h2 className="sec-title" id="projects-title">
            Selected projects
          </h2>
          <div
            className="fsw"
            ref={fswRef}
            role="group"
            aria-label="Filter projects by category"
            onPointerLeave={() => setHoverKey(null)}
          >
            <span className="fsw-pill" ref={pillRef} aria-hidden="true" />
            {PROJECT_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                data-filter={f.key}
                className={f.key === activePillKey ? "on" : ""}
                aria-pressed={f.key === filter}
                onClick={() => setFilter(f.key)}
                onPointerEnter={() => setHoverKey(f.key)}
                onFocus={() => setHoverKey(f.key)}
                onBlur={() => setHoverKey(null)}
              >
                {f.label}
                <span className="pfn">{f.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="pgrid">
          {visibleProjects.map((project) => (
            <article key={project.hash} className="pcard" data-cat={project.categories.join(" ")}>
              <div className="pcard-top">
                <span className="ph">{project.hash}</span>
                <span>{project.kind}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="pcard-stack">{project.stack}</div>
              <div className="pcard-links">
                {project.liveUrl && (
                  <a
                    className="live"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live
                  </a>
                )}
                {project.sourceUrl && (
                  <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                    Source →
                  </a>
                )}
                {project.privateRepo && <span className="priv">Private repo</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
