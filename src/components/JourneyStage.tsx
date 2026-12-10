"use client";

import { useEffect, useRef, useState } from "react";
import { CAREER_STOPS } from "@/data/portfolio";

interface JourneyStageProps {
  activeStop: number;
  onStopChange: (idx: number) => void;
  scrollToStopRef: React.MutableRefObject<((idx: number) => void) | null>;
}

interface Ripple {
  x: number;
  y: number;
  t: number;
}

export function JourneyStage({
  activeStop,
  onStopChange,
  scrollToStopRef,
}: JourneyStageProps) {
  const runwayRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const travelDotRef = useRef<SVGCircleElement>(null);

  const [mobileStop, setMobileStop] = useState(7);
  const [isMobile, setIsMobile] = useState(false);

  const activeStopRef = useRef(activeStop);
  activeStopRef.current = activeStop;

  const mobileStopRef = useRef(mobileStop);
  mobileStopRef.current = mobileStop;

  const displayStopIdx = isMobile ? mobileStop : activeStop === 0 ? 7 : activeStop;
  const activeData = CAREER_STOPS[displayStopIdx - 1] ?? CAREER_STOPS[6];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 860);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const card = cardRef.current;
    if (!hero || !card) return;
    if (isMobile) {
      hero.inert = false;
      card.inert = false;
    } else {
      hero.inert = activeStop > 0;
      card.inert = activeStop <= 0;
    }
  }, [activeStop, isMobile]);

  useEffect(() => {
    const scrollToStop = (idx: number) => {
      if (window.innerWidth <= 860) {
        const next = idx < 1 ? 7 : idx > 7 ? 1 : idx;
        setMobileStop(next);
        onStopChange(next);
        return;
      }
      const runway = runwayRef.current;
      if (!runway) return;
      const clamped = Math.max(0, Math.min(7, idx));
      const maxScroll = Math.max(1, runway.offsetHeight - window.innerHeight);
      const top = runway.offsetTop + (clamped / 7) * maxScroll;
      window.scrollTo({ top, behavior: "smooth" });
    };
    scrollToStopRef.current = scrollToStop;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      const runway = runwayRef.current;
      if (!runway) return;
      const rect = runway.getBoundingClientRect();
      if (rect.top <= 40 && rect.bottom >= window.innerHeight * 0.5) {
        const curr = window.innerWidth <= 860 ? mobileStopRef.current : activeStopRef.current;
        if (e.key === "ArrowRight") scrollToStop(curr + 1);
        if (e.key === "ArrowLeft") scrollToStop(curr - 1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onStopChange, scrollToStopRef]);

  useEffect(() => {
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    const canvas = canvasRef.current;
    const world = worldRef.current;
    const svg = svgRef.current;
    const card = cardRef.current;
    const travelDot = travelDotRef.current;
    if (!runway || !sticky || !canvas || !world || !svg || !card || !travelDot) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999, nx: 0, ny: 0 };
    const ripples: Ripple[] = [];

    // Camera state in SVG world coordinates (iberezh.site viewBox engine)
    const cam = { cx: 600, cy: 130, vw: 1260, rx: 0, ry: 0, beaconX: 1115, beaconY: 165, vel: 0, glow: 0.55 };
    const tgt = { cx: 600, cy: 130, vw: 1260, rx: 0, ry: 0, beaconX: 1115, beaconY: 165 };
    let lastArrivedStop = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const r = sticky.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.nx = (mouse.x / r.width - 0.5) * 2;
      mouse.ny = (mouse.y / r.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
      mouse.nx = 0;
      mouse.ny = 0;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion || window.innerWidth <= 860) return;
      const r = sticky.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      const scale = r.width / cam.vw;
      const vhWorld = cam.vw * (r.height / r.width);
      const wx = cam.cx - cam.vw / 2 + px / scale;
      const wy = cam.cy - vhWorld / 2 + py / scale;
      ripples.push({ x: wx, y: wy, t: performance.now() });
    };

    sticky.addEventListener("pointermove", onPointerMove);
    sticky.addEventListener("pointerleave", onPointerLeave);
    sticky.addEventListener("pointerdown", onPointerDown);

    const frameForStop = (idx: number, W: number, H: number) => {
      if (idx === 0) {
        const vw = Math.max(1220, 1260 * (1280 / Math.max(900, W)));
        const vhWorld = vw * (H / W);
        // Position the graph nicely in the lower half of the overview viewport
        return { cx: 600, cy: 165 - vhWorld * 0.16, vw, bx: 1115, by: 165 };
      }
      const s = CAREER_STOPS[idx - 1];
      const zoomVw = Math.max(460, Math.min(620, 560 * (1280 / Math.max(960, W))));
      // Offset center left so the active node sits at ~64% screen width (clear of the left card)
      return {
        cx: s.x - zoomVw * 0.14,
        cy: s.y + 8,
        vw: zoomVw,
        bx: s.x,
        by: s.y,
      };
    };

    const tick = (now: number) => {
      const W = sticky.clientWidth || window.innerWidth;
      const H = sticky.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
      }

      if (W <= 860) {
        svg.setAttribute("viewBox", "0 0 1200 340");
        world.style.transform = "";
        card.style.transform = "";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = "rgba(241, 241, 236, 0.09)";
        for (let y = 16; y < H; y += 26) {
          for (let x = 16; x < W; x += 26) {
            ctx.fillRect(x, y, 1.5, 1.5);
          }
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      const rect = runway.getBoundingClientRect();
      const maxScroll = Math.max(1, runway.offsetHeight - H);
      const progress = Math.min(1, Math.max(0, -rect.top / maxScroll));
      const f = progress * 7;
      const activeIdx = f < 0.32 ? 0 : Math.min(7, Math.round(f));

      if (activeIdx !== activeStopRef.current) {
        activeStopRef.current = activeIdx;
        onStopChange(activeIdx);
      }

      // Continuous interpolation with parabolic zoom-out arc between stops (iberezh.site mechanic)
      const i0 = Math.floor(f);
      const i1 = Math.min(7, i0 + 1);
      const rawT = Math.max(0, Math.min(1, (f - i0 - 0.18) / 0.64));
      const easeT = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

      const f0 = frameForStop(i0, W, H);
      const f1 = frameForStop(i1, W, H);

      tgt.cx = f0.cx + (f1.cx - f0.cx) * easeT;
      tgt.cy = f0.cy + (f1.cy - f0.cy) * easeT;
      tgt.vw = f0.vw + (f1.vw - f0.vw) * easeT;

      if (i0 > 0 && !reducedMotion) {
        const dist = Math.hypot(f1.cx - f0.cx, f1.cy - f0.cy);
        const avgVw = (f0.vw + f1.vw) / 2;
        tgt.vw *= 1 + Math.min(0.42, (dist / avgVw) * 0.65) * Math.sin(Math.PI * easeT);
      }

      tgt.beaconX = f0.bx + (f1.bx - f0.bx) * easeT;
      tgt.beaconY = f0.by + (f1.by - f0.by) * easeT;

      if (activeIdx > 0 && activeIdx !== lastArrivedStop && !reducedMotion) {
        const s = CAREER_STOPS[activeIdx - 1];
        if (Math.hypot(cam.beaconX - s.x, cam.beaconY - s.y) < 42) {
          lastArrivedStop = activeIdx;
          ripples.push({ x: s.x, y: s.y, t: now });
        }
      } else if (activeIdx === 0) {
        lastArrivedStop = 0;
      }

      const lerp = reducedMotion ? 1 : 0.14;
      const prevBx = cam.beaconX;
      const prevBy = cam.beaconY;
      cam.cx += (tgt.cx - cam.cx) * lerp;
      cam.cy += (tgt.cy - cam.cy) * lerp;
      cam.vw += (tgt.vw - cam.vw) * lerp;
      cam.beaconX += (tgt.beaconX - cam.beaconX) * 0.18;
      cam.beaconY += (tgt.beaconY - cam.beaconY) * 0.18;

      const scale = W / cam.vw;
      const vhWorld = cam.vw * (H / W);
      const stepVel = Math.hypot(cam.beaconX - prevBx, cam.beaconY - prevBy) * scale;
      cam.vel += (stepVel - cam.vel) * 0.2;
      const glowTarget = Math.min(1, (activeIdx === 0 ? 0.55 : 0.85) + 0.45 * Math.min(1, cam.vel / 5));
      cam.glow += (glowTarget - cam.glow) * 0.08;

      // Apply dynamic SVG viewBox
      svg.setAttribute(
        "viewBox",
        `${(cam.cx - cam.vw / 2).toFixed(2)} ${(cam.cy - vhWorld / 2).toFixed(2)} ${cam.vw.toFixed(2)} ${vhWorld.toFixed(2)}`
      );

      // Update traveling commit beacon
      if (activeIdx === 0 && f < 0.25) {
        travelDot.setAttribute("opacity", "0");
      } else {
        travelDot.setAttribute("cx", cam.beaconX.toFixed(1));
        travelDot.setAttribute("cy", cam.beaconY.toFixed(1));
        travelDot.setAttribute("opacity", "0.95");
      }

      // 3D perspective mouse tilt on world + floating card
      tgt.ry = reducedMotion ? 0 : mouse.nx * 2.8;
      tgt.rx = reducedMotion ? 0 : -mouse.ny * 1.9;
      cam.rx += (tgt.rx - cam.rx) * 0.09;
      cam.ry += (tgt.ry - cam.ry) * 0.09;

      world.style.transform = `perspective(1200px) rotateX(${cam.rx.toFixed(2)}deg) rotateY(${cam.ry.toFixed(2)}deg)`;
      if (activeIdx > 0) {
        card.style.transform = `perspective(1000px) rotateX(${(cam.rx * 0.65).toFixed(2)}deg) rotateY(${(cam.ry * 0.65).toFixed(2)}deg)`;
      } else {
        card.style.transform = "";
      }

      // Multi-layer 3D parallax dot-matrix canvas (iberezh.site #bg engine)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const ox = (cam.vw / 2 - cam.cx) * scale;
      const oy = (vhWorld / 2 - cam.cy) * scale;
      const sx = ox + cam.beaconX * scale;
      const sy = oy + cam.beaconY * scale;

      // Soft yellow radial atmosphere behind active beacon
      if (cam.glow > 0.02) {
        const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, 270);
        grad.addColorStop(0, `rgba(255, 245, 0, ${(0.1 * cam.glow).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 245, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(sx - 270, sy - 270, 540, 540);
      }

      // Far parallax starfield layer (35% camera speed)
      const farStep = 44 * Math.pow(Math.max(0.5, scale), 0.25);
      const farX = ((0.35 * ox) % farStep + farStep) % farStep;
      const farY = ((0.35 * oy) % farStep + farStep) % farStep;
      ctx.fillStyle = "rgba(255, 255, 255, 0.075)";
      ctx.beginPath();
      for (let x = farX; x < W; x += farStep) {
        for (let y = farY; y < H; y += farStep) {
          ctx.rect(x, y, 1.1, 1.1);
        }
      }
      ctx.fill();

      // Prune expired shockwaves
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].t > 1600) ripples.splice(i, 1);
      }
      const screenRipples = ripples.map((rp) => ({
        x: ox + rp.x * scale,
        y: oy + rp.y * scale,
        r: (now - rp.t) * 0.56,
        fade: Math.max(0, 1 - (now - rp.t) / 1600),
      }));

      // Foreground adaptive octave dot grid
      const logScale = Math.log2(Math.max(0.2, 16 * scale) / 14);
      const frac = logScale - Math.floor(logScale);
      const g = 14 * Math.pow(2, frac);
      const g2 = g * 2;
      const startX = ((ox % g2) + g2) % g2 - g2;
      const startY = ((oy % g2) + g2) % g2 - g2;

      const whiteBuckets: number[][] = Array.from({ length: 12 }, () => []);
      const yellowBuckets: number[][] = Array.from({ length: 12 }, () => []);
      const repelStrength = 7 * Math.min(1, cam.vel / 7) * cam.glow;

      const plotDot = (x: number, y: number, baseAlpha: number) => {
        const dx = x - sx;
        const dy = y - sy;
        const d2 = dx * dx + dy * dy;
        let boost = 0;
        let pushX = 0;
        let pushY = 0;

        if (d2 < 140000) {
          boost = cam.glow * Math.exp(-d2 / 34000) * 0.72;
          if (repelStrength > 0.05 && d2 < 28000) {
            const d = Math.sqrt(d2) || 1;
            const p = Math.exp(-d2 / 7500) * repelStrength;
            pushX += (dx / d) * p;
            pushY += (dy / d) * p;
          }
        }

        if (mouse.x > -100) {
          const mdx = x - mouse.x;
          const mdy = y - mouse.y;
          const md2 = mdx * mdx + mdy * mdy;
          if (md2 < 24000) {
            const md = Math.sqrt(md2) || 1;
            const mb = Math.pow(1 - md / 155, 1.8);
            boost = Math.max(boost, mb * 0.75);
            pushX += (mdx / md) * mb * 6;
            pushY += (mdy / md) * mb * 6;
          }
        }

        for (const rp of screenRipples) {
          const rdx = x - rp.x;
          const rdy = y - rp.y;
          const rd = Math.sqrt(rdx * rdx + rdy * rdy);
          const band = (rd - rp.r) / 26;
          if (band > -3 && band < 3) {
            const amp = Math.exp(-band * band) * rp.fade;
            boost += 0.85 * amp;
            pushX += (rdx / (rd || 1)) * amp * 8;
            pushY += (rdy / (rd || 1)) * amp * 8;
          }
        }

        const bucket = Math.min(11, Math.round(11 * Math.min(1, baseAlpha + boost)));
        if (bucket > 0) {
          (boost > 0.08 ? yellowBuckets : whiteBuckets)[bucket].push(x + pushX, y + pushY);
        }
      };

      const subAlpha = 0.14 * frac;
      for (let x = startX; x < W + g2; x += g2) {
        for (let y = startY; y < H + g2; y += g2) {
          plotDot(x, y, 0.14);
          if (subAlpha > 0.015) {
            plotDot(x + g, y, subAlpha);
            plotDot(x, y + g, subAlpha);
            plotDot(x + g, y + g, subAlpha);
          }
        }
      }

      const flushBuckets = (buckets: number[][], rgb: string, size: number) => {
        const half = size / 2;
        for (let i = 1; i < buckets.length; i++) {
          const arr = buckets[i];
          if (!arr.length) continue;
          ctx.fillStyle = `rgba(${rgb}, ${(i / 11).toFixed(3)})`;
          ctx.beginPath();
          for (let j = 0; j < arr.length; j += 2) {
            ctx.rect(arr[j] - half, arr[j + 1] - half, size, size);
          }
          ctx.fill();
        }
      };

      flushBuckets(whiteBuckets, "255,255,255", 1.6);
      flushBuckets(yellowBuckets, "255,245,0", 2.3);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      sticky.removeEventListener("pointermove", onPointerMove);
      sticky.removeEventListener("pointerleave", onPointerLeave);
      sticky.removeEventListener("pointerdown", onPointerDown);
    };
  }, [onStopChange]);

  const handleStopClick = (idx: number) => {
    scrollToStopRef.current?.(idx);
  };

  return (
    <section className="journey-runway" id="journey" ref={runwayRef} aria-label="Interactive career journey">
      <div className="journey-sticky" id="journey-sticky" ref={stickyRef}>
        <canvas id="journey-bg-canvas" ref={canvasRef} aria-hidden="true" />

        {/* Overview Hero Overlay */}
        <div
          className={`hero-overlay pad ${!isMobile && activeStop > 0 ? "is-hidden" : ""}`}
          id="hero-overlay"
          ref={heroRef}
        >
          <div className="wrap">
            <div className="hero-head">
              <h1>
                I build full-stack products
                <br />
                from the protocol up.
              </h1>
              <p className="hero-sub">
                I&apos;m Premchand Dasari, a full-stack software engineer in Greater Nottingham.
                I ship web apps, remote-desktop tools, browser extensions, mobile apps and
                serverless AWS systems — end to end.
              </p>
              <div className="hero-actions">
                <a
                  className="btn-ghost"
                  href="https://www.linkedin.com/in/premchand-dasari/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  Connect on LinkedIn
                </a>
                <a
                  className="btn-highlight"
                  href="https://github.com/prem573/storage-cookie-editor"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="pulse-dot" aria-hidden="true" />
                  <span className="btn-highlight-text">
                    <b>Storage &amp; Cookie Editor · v2</b>
                    <span>Chrome MV3 + Cloudflare Workers one-time share relay</span>
                  </span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Inspector Card */}
        <aside
          className={`stage-card ${isMobile || activeStop > 0 ? "is-visible" : ""}`}
          id="stage-card"
          ref={cardRef}
          aria-live="polite"
        >
          <div className="sc-top">
            <div className="sc-meta">
              <span className={`sc-badge ${activeData.yellow ? "is-yellow" : ""}`} id="sc-badge">
                {activeData.branch}
              </span>
              <span id="sc-hash">{activeData.hash}</span>
              <span id="sc-dates">{activeData.dates}</span>
            </div>
            <div className="sc-pager">
              <button
                type="button"
                id="sc-prev"
                aria-label="Previous milestone"
                onClick={() => handleStopClick((isMobile ? mobileStop : activeStop) - 1)}
              >
                &lt;
              </button>
              <span id="sc-counter">{`0${displayStopIdx} / 07`}</span>
              <button
                type="button"
                id="sc-next"
                aria-label="Next milestone"
                onClick={() => handleStopClick((isMobile ? mobileStop : activeStop) + 1)}
              >
                &gt;
              </button>
            </div>
          </div>
          <h2 className="sc-title" id="sc-title">
            {activeData.title}
          </h2>
          <p className="sc-desc" id="sc-desc">
            {activeData.desc}
          </p>
          <div className="sc-metrics" id="sc-metrics">
            {activeData.metrics.map(([val, label]) => (
              <div key={label}>
                <b>{val}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="sc-sec">
            <h4>What I did</h4>
            <ul className="sc-list" id="sc-list">
              {activeData.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="sc-sec">
            <h4>Highlights</h4>
            <div className="sc-pills" id="sc-pills">
              {activeData.pills.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          </div>
          <div className="sc-sec">
            <h4>Stack</h4>
            <div className="sc-stack" id="sc-stack">
              {activeData.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className="sc-sec">
            <h4>What I took from it</h4>
            <p className="sc-takeaway" id="sc-takeaway">
              {activeData.takeaway}
            </p>
          </div>
          <div className="sc-foot">
            <a href="#projects">See the projects →</a>
            <a href="#posts">Latest builds →</a>
            <a href="#contact">Get in touch →</a>
          </div>
        </aside>

        {/* 3D Camera World */}
        <div className="camera-world" id="camera-world" ref={worldRef}>
          <svg
            className="git-svg"
            id="git-svg"
            ref={svgRef}
            viewBox="0 0 1200 340"
            role="img"
            aria-label="Interactive career git graph from RGUKT Srikakulam through SGC, ScaleOrange, Visakhapatnam Gems, Ushnik Technologies, Systems and AI to Greater Nottingham"
          >
            {/* Main trunk */}
            <line x1="36" y1="165" x2="1115" y2="165" stroke="#f1f1ec" strokeWidth="2.4" strokeOpacity="0.82" />
            <text x="36" y="148" className="git-branch-tag">
              main
            </text>

            {/* Upper yellow branch (Systems & AI) */}
            <path
              d="M 755 165 C 830 165, 875 82, 955 82 C 1030 82, 1065 165, 1115 165"
              fill="none"
              stroke="#fff500"
              strokeWidth="3"
            />
            <text x="875" y="74" className="git-branch-tag" style={{ fill: "#fff500" }}>
              build
            </text>

            {/* Lower white branch (Nottingham, UK) */}
            <path
              d="M 755 165 C 815 165, 845 245, 925 245 C 1015 245, 1060 165, 1115 165"
              fill="none"
              stroke="#f1f1ec"
              strokeWidth="2"
              strokeOpacity="0.8"
            />
            <text x="915" y="264" className="git-branch-tag">
              uk
            </text>

            {/* Traveling yellow commit beacon */}
            <circle
              ref={travelDotRef}
              id="travel-dot"
              cx="110"
              cy="165"
              r="5.5"
              fill="#fff500"
              opacity="0"
              style={{ filter: "drop-shadow(0 0 10px #fff500)" }}
            />

            {/* Commit sub-branches */}
            {CAREER_STOPS.map((stop) => {
              if (!stop.commits.length) return null;
              const isUp = stop.commitsDir === "up";
              const lineY1 = isUp ? stop.y - 8 : stop.y + 8;
              const lineY2 = isUp ? stop.y - 92 : stop.y + 97;
              const isActive = (isMobile ? mobileStop : activeStop) === stop.id;
              return (
                <g
                  key={`c-${stop.id}`}
                  className={`git-node-commits ${isActive ? "is-active" : ""}`}
                  data-stop={stop.id}
                >
                  <line
                    x1={stop.x}
                    y1={lineY1}
                    x2={stop.x}
                    y2={lineY2}
                    stroke={stop.yellow ? "#fff500" : "#5c5c66"}
                    strokeOpacity={stop.yellow ? 0.6 : 1}
                    strokeWidth="1"
                  />
                  {stop.commits.map((c, ci) => {
                    const cy = isUp ? stop.y - 36 - ci * 24 : stop.y + 37 + ci * 24;
                    return (
                      <g key={c.hash}>
                        <circle
                          cx={stop.x}
                          cy={cy}
                          r="2.3"
                          fill={stop.yellow ? "#fff500" : "#f1f1ec"}
                        />
                        <text x={stop.x + 10} y={cy + 3} className="git-mini-hash">
                          {c.hash}
                        </text>
                        <text x={stop.x + 57} y={cy + 3} className="git-mini-text">
                          {c.text}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {/* Clickable Career Nodes */}
            {CAREER_STOPS.map((stop) => {
              const isActive = (isMobile ? mobileStop : activeStop) === stop.id;
              const titleY = stop.labelPos === "above" ? stop.y - 35 : stop.y + 35;
              const dateY = stop.labelPos === "above" ? stop.y - 18 : stop.y + 52;
              return (
                <g
                  key={stop.id}
                  className={`git-node ${stop.yellow ? "is-yellow" : ""} ${isActive ? "is-active" : ""}`}
                  data-stop={stop.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${stop.label}, ${stop.dateShort}`}
                  onClick={() => handleStopClick(stop.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleStopClick(stop.id);
                    }
                  }}
                >
                  <circle className="pulse-ring" cx={stop.x} cy={stop.y} r={stop.head ? 18 : 16} />
                  <circle className="ring" cx={stop.x} cy={stop.y} r={stop.head ? 9 : 7.5} />
                  <text x={stop.x} y={titleY} textAnchor="middle" className="label-title">
                    {stop.label}
                  </text>
                  <text x={stop.x} y={dateY} textAnchor="middle" className="label-date">
                    {stop.dateShort}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Bottom Terminal HUD */}
        <div className={`stage-hud ${activeStop > 0 ? "is-right" : ""}`} id="stage-hud">
          <span className="prompt">$</span>
          <span id="hud-cmd">
            {activeStop === 0
              ? "git log --graph --oneline"
              : `git checkout ${activeData.hash}  # ${activeData.branch}`}
          </span>
          <span className="sep">·</span>
          <span id="hud-hint">
            {activeStop === 0
              ? "scroll to fly through · click any node"
              : `stop 0${activeStop} / 07 · ← / → or scroll`}
          </span>
        </div>
      </div>
    </section>
  );
}
