"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_TOPICS } from "@/data/portfolio";

const CURVES = [
  { topic: "A job or a role", d: "M 700 98 C 790 98, 830 24, 935 24", cy: 24 },
  { topic: "A product to build", d: "M 700 98 C 790 98, 835 61, 935 61", cy: 61 },
  { topic: "A question about a project", d: "M 700 98 C 800 98, 845 98, 935 98", cy: 98 },
  { topic: "Just saying hi", d: "M 700 98 C 790 98, 835 135, 935 135", cy: 135 },
  { topic: "Something else", d: "M 700 98 C 790 98, 830 172, 935 172", cy: 172 },
];

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const [topic, setTopic] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    const ripples: { x: number; y: number; t: number }[] = [];
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onPointerLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      const r = section.getBoundingClientRect();
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
    };

    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerleave", onPointerLeave);
    section.addEventListener("pointerdown", onPointerDown);

    const draw = (now: number) => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight + 200 && rect.bottom > -200) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        for (let i = ripples.length - 1; i >= 0; i--) {
          if (now - ripples[i].t > 1400) ripples.splice(i, 1);
        }

        const glowX = w * 0.6;
        const glowY = 130;
        const gap = 24;
        const cols = Math.ceil(w / gap) + 1;
        const rows = Math.ceil(h / gap) + 1;

        for (let r = 0; r < rows; r++) {
          const y = r * gap + 12;
          for (let c = 0; c < cols; c++) {
            const x = c * gap + 12;
            const dx = x - glowX;
            const dy = y - glowY;
            const d2 = dx * dx + dy * dy;
            let boost = d2 < 240 * 240 ? Math.pow(1 - Math.sqrt(d2) / 240, 1.7) : 0;
            let ox = 0;
            let oy = 0;

            if (mouse.x > -100) {
              const mdx = x - mouse.x;
              const mdy = y - mouse.y;
              const md2 = mdx * mdx + mdy * mdy;
              if (md2 < 160 * 160) {
                const md = Math.sqrt(md2) || 1;
                const mb = Math.pow(1 - md / 160, 1.8) * 0.75;
                boost = Math.min(1, boost + mb);
                ox += (mdx / md) * mb * 7;
                oy += (mdy / md) * mb * 7;
              }
            }

            for (const rp of ripples) {
              const rdx = x - rp.x;
              const rdy = y - rp.y;
              const rd = Math.hypot(rdx, rdy) || 1;
              const age = (now - rp.t) / 1000;
              const band = 1 - Math.abs(rd - 480 * age) / 55;
              if (band > 0) {
                const amp = band * (1 - age / 1.4);
                boost = Math.min(1, boost + amp * 0.85);
                ox += (rdx / rd) * amp * 8;
                oy += (rdy / rd) * amp * 8;
              }
            }

            if (boost > 0.04) {
              ctx.fillStyle = `rgba(255, 245, 0, ${(0.12 + boost * 0.72).toFixed(3)})`;
              const rad = 1.0 + boost * 1.35;
              ctx.beginPath();
              ctx.arc(x + ox, y + oy, rad, 0, Math.PI * 2);
              ctx.fill();
            } else {
              ctx.fillStyle = "rgba(241, 241, 236, 0.085)";
              ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
            }
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      section.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimName = name.trim();
    const trimEmail = email.trim();
    const trimMsg = message.trim();
    if (!trimName || !trimEmail || !trimMsg) {
      setStatus("Please fill in your name, email and message.");
      return;
    }
    const emailInput = emailRef.current;
    if ((emailInput && !emailInput.checkValidity()) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimEmail)) {
      setStatus("Please enter a valid email address.");
      emailInput?.focus();
      return;
    }
    const subject = encodeURIComponent(`[${topic || "Hello from premchand.co.uk"}] from ${trimName}`);
    const body = encodeURIComponent(`${trimMsg}\n\n— ${trimName} (${trimEmail})`);
    window.location.href = `mailto:premdivyan@gmail.com?subject=${subject}&body=${body}`;
    setStatus("Opening your mail client to send to premdivyan@gmail.com…");
  };

  return (
    <section className="contact-band pad" id="contact" ref={sectionRef} aria-labelledby="contact-title">
      <canvas id="contact-dot-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="wrap">
        <div className="fut-wrap">
          <svg className="fut" viewBox="0 0 1160 190" aria-label="Interactive contact topics graph">
            <line x1="20" y1="98" x2="700" y2="98" stroke="#f1f1ec" strokeWidth="1.8" strokeOpacity="0.7" />
            <path d="M 380 98 C 460 98, 515 58, 585 58 C 640 58, 665 98, 700 98" fill="none" stroke="#fff500" strokeWidth="2.4" />
            <path d="M 380 98 C 440 98, 465 136, 520 136 C 595 136, 650 98, 700 98" fill="none" stroke="#f1f1ec" strokeWidth="1.8" strokeOpacity="0.75" />

            <circle cx="65" cy="98" r="4.5" fill="#0e0e11" stroke="#f1f1ec" strokeWidth="1.8" />
            <text x="65" y="118" textAnchor="middle" className="git-branch-tag">RGUKT</text>
            <circle cx="170" cy="98" r="4.5" fill="#0e0e11" stroke="#f1f1ec" strokeWidth="1.8" />
            <text x="170" y="118" textAnchor="middle" className="git-branch-tag">SGC</text>
            <circle cx="275" cy="98" r="4.5" fill="#0e0e11" stroke="#f1f1ec" strokeWidth="1.8" />
            <text x="275" y="118" textAnchor="middle" className="git-branch-tag">ScaleOrange</text>
            <circle cx="380" cy="98" r="4.5" fill="#0e0e11" stroke="#f1f1ec" strokeWidth="1.8" />
            <text x="380" y="118" textAnchor="middle" className="git-branch-tag">Ushnik</text>
            <circle cx="585" cy="58" r="4.5" fill="#0e0e11" stroke="#fff500" strokeWidth="2" />
            <text x="585" y="45" textAnchor="middle" className="git-branch-tag" style={{ fill: "#fff500" }}>
              Systems &amp; AI
            </text>
            <circle cx="520" cy="136" r="4.5" fill="#0e0e11" stroke="#f1f1ec" strokeWidth="1.8" />
            <text x="520" y="156" textAnchor="middle" className="git-branch-tag">Nottingham</text>

            {CURVES.map((c) => (
              <g key={c.topic}>
                <path
                  className={`fut-curve ${topic === c.topic ? "active" : ""}`}
                  data-topic={c.topic}
                  d={c.d}
                  onClick={() => setTopic(c.topic)}
                />
                <path
                  className="fut-curve-hit"
                  data-topic={c.topic}
                  d={c.d}
                  onClick={() => setTopic(c.topic)}
                />
              </g>
            ))}

            <text
              x="700"
              y="28"
              textAnchor="middle"
              style={{ fontFamily: "var(--sans)", fontSize: 15, fontWeight: 800, fill: "#fff500" }}
            >
              Now
            </text>
            <line x1="700" y1="36" x2="700" y2="85" stroke="#fff500" strokeOpacity="0.45" strokeDasharray="2 4" />
            <circle cx="700" cy="98" r="8" fill="#fff500" />

            {CURVES.map((c) => (
              <g
                key={`t-${c.topic}`}
                className="fut-target"
                data-topic={c.topic}
                onClick={() => setTopic(c.topic)}
              >
                <circle
                  className={`fut-target-dot ${topic === c.topic ? "active" : ""}`}
                  cx="935"
                  cy={c.cy}
                  r="5"
                />
                <text
                  x="950"
                  y={c.cy + 4}
                  className={`fut-target-label ${topic === c.topic ? "active" : ""}`}
                >
                  {c.topic}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="contact">
          <div className="side">
            <h2 id="contact-title">What&apos;s next?</h2>
            <ul className="why">
              <li>
                <i aria-hidden="true" />
                <div>
                  <b>A job or a role</b>
                  <span>
                    Based in Greater Nottingham, UK — looking for full-stack or product
                    engineering teams where ownership matters.
                  </span>
                </div>
              </li>
              <li>
                <i aria-hidden="true" />
                <div>
                  <b>A product to build</b>
                  <span>
                    End-to-end web, mobile, desktop or cloud builds: Next.js, Node.js, Java,
                    Python, React Native and AWS.
                  </span>
                </div>
              </li>
              <li>
                <i aria-hidden="true" />
                <div>
                  <b>A question about a project</b>
                  <span>
                    Ask about UltraViewer&apos;s dirty-tile protocol, CloudPix&apos;s AWS SAM
                    pipeline, or any open-source repo.
                  </span>
                </div>
              </li>
              <li>
                <i aria-hidden="true" />
                <div>
                  <b>Just saying hi</b>
                  <span>
                    Always happy to chat about full-stack engineering, reverse engineering or
                    collaborating on something new.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <form id="contact-form" className="fm" noValidate onSubmit={handleSubmit} aria-label="Send me a message">
            <div className="two">
              <label htmlFor="f-name">
                Name
                <input
                  id="f-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  placeholder="Alex Morgan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label htmlFor="f-email">
                Email
                <input
                  ref={emailRef}
                  id="f-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={200}
                  placeholder="alex@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
            </div>
            <fieldset>
              <legend>What&apos;s it about?</legend>
              <div className="types" id="topic-buttons">
                {CONTACT_TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    data-t={t}
                    className={t === "Something else" ? "other" : ""}
                    aria-pressed={topic === t}
                    onClick={() => setTopic(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <input type="hidden" id="f-subj" name="subject" value={topic} />
            </fieldset>
            <label htmlFor="f-msg">
              Message
              <textarea
                id="f-msg"
                name="message"
                required
                placeholder="Tell me what you're building or working on…"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                    e.currentTarget.form?.requestSubmit();
                  }
                }}
              />
            </label>
            <div className="fm-row">
              <span className="hint">Ctrl + Enter to send</span>
              <button type="submit" className="btn-main">
                Send message →
              </button>
            </div>
            <p className="fm-status" id="f-status" role="status" aria-live="polite">
              {status}
            </p>
            <div className="dm-row">
              <span>Prefer a DM?</span>
              <div className="dm-links">
                <a href="https://www.linkedin.com/in/premchand-dasari/" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href="https://github.com/prem573" target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
