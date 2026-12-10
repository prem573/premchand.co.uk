"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const BRANCHES = [
  { hash: "a1f4c09", name: "journey", what: "Scroll-driven 3D career git graph", href: "/#journey" },
  { hash: "82cdc7e", name: "builds", what: "Latest builds & technical posts", href: "/#posts" },
  { hash: "4a7b91e", name: "projects", what: "Selected open-source & client work", href: "/#projects" },
  { hash: "5b1e904", name: "contact", what: "Start a conversation", href: "/#contact" },
];

export function DotField404() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let rafId = 0;
    let pointer: [number, number] | null = null;
    let dots: { x: number; y: number; ink: boolean; ox: number; oy: number; hot: number }[] = [];
    const ripples: { x: number; y: number; t: number }[] = [];

    const buildGrid = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      if (!W || !H) {
        dots = [];
        return;
      }
      canvas.width = W * dpr;
      canvas.height = H * dpr;

      const step = W < 600 ? 9 : 13;
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const octx = off.getContext("2d");
      if (!octx) return;
      const fontSize = Math.min(1.3 * H, W / 2.05);
      octx.font = `900 ${fontSize}px ${getComputedStyle(document.body).fontFamily}`;
      octx.textBaseline = "middle";
      octx.textAlign = "center";
      octx.fillText("404", W / 2, H / 2 + 0.04 * fontSize);
      const img = octx.getImageData(0, 0, W, H).data;

      dots = [];
      for (let y = step / 2; y < H; y += step) {
        for (let x = step / 2; x < W; x += step) {
          dots.push({
            x,
            y,
            ink: img[(Math.round(y) * W + Math.round(x)) * 4 + 3] > 128,
            ox: 0,
            oy: 0,
            hot: 0,
          });
        }
      }
    };

    const draw = (now: number) => {
      rafId = 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      let active = false;

      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].t > 1400) ripples.splice(i, 1);
      }

      for (const dot of dots) {
        let tx = 0;
        let ty = 0;
        let hot = 0;

        if (pointer) {
          const dx = dot.x - pointer[0];
          const dy = dot.y - pointer[1];
          const d = Math.hypot(dx, dy);
          if (d < 110 && d > 0) {
            const f = (1 - d / 110) ** 2;
            tx += (dx / d) * f * 16;
            ty += (dy / d) * f * 16;
            hot = Math.max(hot, f);
          }
        }

        for (const rp of ripples) {
          const age = (now - rp.t) / 1000;
          const radius = 520 * age;
          const dx = dot.x - rp.x;
          const dy = dot.y - rp.y;
          const d = Math.hypot(dx, dy) || 1;
          const band = 1 - Math.abs(d - radius) / 60;
          if (band > 0) {
            const amp = band * (1 - age / 1.4);
            tx += (dx / d) * amp * 14;
            ty += (dy / d) * amp * 14;
            hot = Math.max(hot, amp);
          }
        }

        dot.ox += (tx - dot.ox) * 0.18;
        dot.oy += (ty - dot.oy) * 0.18;
        dot.hot += (hot - dot.hot) * 0.2;
        if (Math.abs(dot.ox) + Math.abs(dot.oy) > 0.05 || dot.hot > 0.01) active = true;

        const alpha = dot.ink ? 0.95 : 0.16 + 0.5 * dot.hot;
        ctx.fillStyle =
          dot.hot > 0.25
            ? `rgba(255,245,0,${Math.min(1, alpha + 0.4 * dot.hot)})`
            : dot.ink
              ? `rgba(241,241,236,${alpha})`
              : `rgba(140,140,150,${alpha})`;
        const size = dot.ink ? 3.2 + 1.6 * dot.hot : 1.6 + 1.6 * dot.hot;
        ctx.fillRect(dot.x + dot.ox - size / 2, dot.y + dot.oy - size / 2, size, size);
      }

      if (active || ripples.length) rafId = requestAnimationFrame(draw);
    };

    const kick = () => {
      if (!rafId) rafId = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer = [e.clientX - r.left, e.clientY - r.top];
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
      kick();
    };

    const ro = new ResizeObserver(() => {
      buildGrid();
      kick();
    });
    document.fonts?.ready.then(() => {
      buildGrid();
      kick();
    });
    ro.observe(canvas);

    let timer: ReturnType<typeof setTimeout> | undefined;
    if (!reducedMotion) {
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", onLeave);
      canvas.addEventListener("pointerdown", onDown);
      timer = setTimeout(() => {
        ripples.push({ x: W / 2, y: H / 2, t: performance.now() });
        kick();
      }, 350);
    }

    return () => {
      ro.disconnect();
      if (timer) clearTimeout(timer);
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={canvasRef} className="nf-field" aria-hidden="true" />;
}

export function NotFoundTerminal() {
  const pathname = usePathname() || "/";
  const [hovered, setHovered] = useState<string | null>(null);
  const target = hovered ?? pathname;
  const [typed, setTyped] = useState(target);
  const typedRef = useRef(target);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setInterval(() => {
      if (reduced) typedRef.current = target;
      const cur = typedRef.current;
      if (cur === target) {
        setTyped(cur);
        clearInterval(id);
        return;
      }
      const next = target.startsWith(cur)
        ? target.slice(0, cur.length + 1)
        : cur.slice(0, -1);
      typedRef.current = next;
      setTyped(next);
    }, 16);
    return () => clearInterval(id);
  }, [target]);

  const settled = typed === target;

  return (
    <div className="nf-panel">
      <div className={`nf-term ${hovered ? "ok" : ""}`} role="group" aria-label="What happened">
        <p className="nf-cmd">
          <span className="nf-p">$</span> git checkout <b>{typed}</b>
          <span className="nf-caret" aria-hidden="true" />
        </p>
        <div aria-live="polite">
          {settled &&
            (hovered ? (
              <p className="nf-ok">Switched to branch &apos;{hovered}&apos;</p>
            ) : (
              <div>
                <p className="nf-err">
                  error: pathspec &apos;{pathname}&apos; did not match any file(s) known to git
                </p>
                <p className="nf-hint">hint: switch to a branch that exists</p>
              </div>
            ))}
        </div>
      </div>

      <nav aria-label="Branches that exist" onPointerLeave={() => setHovered(null)}>
        <ul className="nf-br">
          {BRANCHES.map((b) => (
            <li key={b.name}>
              <Link
                href={b.href}
                onPointerEnter={() => setHovered(b.name)}
                onFocus={() => setHovered(b.name)}
                onBlur={() => setHovered(null)}
              >
                <i aria-hidden="true" />
                <span className="nf-h" aria-hidden="true">
                  {b.hash}
                </span>
                <b>{b.name}</b>
                <span className="nf-w">{b.what}</span>
                <svg className="nf-go" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
