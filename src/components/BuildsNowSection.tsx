"use client";

import { useState } from "react";
import { BUILD_POSTS } from "@/data/portfolio";

export function BuildsNowSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("premdivyan@gmail.com");
    } catch {
      const inp = document.getElementById("email-copy-input") as HTMLInputElement | null;
      inp?.select();
      document.execCommand("copy");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <section className="band pad" id="posts" aria-labelledby="posts-title">
        <div className="wrap">
          <h2 className="sec-title" id="posts-title">
            Latest builds &amp; posts
          </h2>
          <div className="reads-grid">
            <div>
              <div className="art-list">
                {BUILD_POSTS.map((post) => (
                  <a
                    key={post.hash}
                    className="art"
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="ah">{post.hash}</span>
                    <div>
                      <b>{post.title}</b>
                      <p className="ares">{post.summary}</p>
                    </div>
                    <span className="ad">{post.date}</span>
                    <svg className="art-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                ))}
              </div>
              <a
                className="all-link"
                href="https://github.com/prem573?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
              >
                All 39 repositories on GitHub →
              </a>
            </div>

            <div className="reads-side">
              <aside className="reads-box">
                <div>
                  <span className="mono end-eyebrow">Where I share work</span>
                  <h3>Follow the builds</h3>
                </div>
                <div className="end-follow">
                  <a
                    className="btn-main"
                    href="https://www.linkedin.com/in/premchand-dasari/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                  <a
                    className="btn-pill"
                    href="https://github.com/prem573"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </aside>

              <aside className="reads-box">
                <div>
                  <span className="mono end-eyebrow">Direct contact</span>
                  <h3>Say hello</h3>
                </div>
                <div className="copy-row">
                  <input
                    id="email-copy-input"
                    type="text"
                    readOnly
                    value="premdivyan@gmail.com"
                    aria-label="Email address"
                  />
                  <button
                    type="button"
                    className="btn-pill"
                    id="copy-email-btn"
                    onClick={handleCopyEmail}
                  >
                    {copied ? "Copied!" : "Copy email"}
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="band pad" id="now" aria-labelledby="now-title">
        <div className="wrap">
          <h2 className="sec-title" id="now-title">
            Now building
          </h2>
          <div className="now-grid">
            <div>
              <p className="now-lead">
                Based in Greater Nottingham, UK — building full-stack web apps, mobile tools,
                Chrome MV3 extensions and AI-assisted desktop workflows.
              </p>
              <p className="now-body">
                I like owning problems across the full stack: wire protocols and AWS SAM
                pipelines underneath, crisp React/Next.js and React Native interfaces on top.
                Currently open to full-stack / product engineering roles and select end-to-end
                client builds.
              </p>
            </div>
            <div className="loop-box">
              <div className="loop-head mono">
                <span>HOW I SHIP</span>
                <span>01 → 04</span>
              </div>
              <ol className="loop-steps">
                <li>
                  <span className="num">01</span>
                  <div>
                    <b>Start from the protocol or schema</b>
                    <span>Get data models, auth, and wire formats right before adding layers.</span>
                  </div>
                </li>
                <li>
                  <span className="num">02</span>
                  <div>
                    <b>Ship vertical slices early</b>
                    <span>Real end-to-end flows beat isolated mocks every time.</span>
                  </div>
                </li>
                <li>
                  <span className="num">03</span>
                  <div>
                    <b>Keep the UI fast and clear</b>
                    <span>Responsive layouts, keyboard-friendly controls, zero bloat.</span>
                  </div>
                </li>
                <li>
                  <span className="num">04</span>
                  <div>
                    <b>Document what actually worked</b>
                    <span>Share real breakdowns on GitHub and LinkedIn after shipping.</span>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
