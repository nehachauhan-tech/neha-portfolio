"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { mobileHeight, sockets, tools, type Tool } from "./stack-layout";
import styles from "./tech-stack.module.css";

const icons: Partial<Record<Tool, string>> = {
  uploadthing: "uploadthing.ico",
  claude: "claude-icon.svg",
  antigravity: "antigravity.svg",
  eks: "aws-eks.svg",
  ecs: "aws-ecs.svg",
};

function ToolIcon({ id }: { id: Tool }) {
  const file = icons[id];
  if (file) return <Image src={"/stack/" + file} alt="" width={48} height={48} unoptimized />;
  return <svg aria-hidden="true"><use href={"/stack/marks.svg#" + (id === "native" ? "react" : id)} /></svg>;
}

function Chip() {
  return (
    <div className={styles.chip} aria-hidden="true">
      <div className={styles.casing}>
        <div className={styles.die}>
          <Image src="/hero/nc-transparent.png" width={140} height={140} alt="" unoptimized />
        </div>
      </div>
    </div>
  );
}

function Wiring({ layout, highlight }: {
  layout: "desktop" | "mobile";
  highlight: (id: Tool) => string;
}) {
  const wide = layout === "desktop";
  return (
    <svg aria-hidden="true" className={wide ? styles.desktop : styles.mobile}
      viewBox={wide ? "0 0 1672 941" : "0 0 400 " + mobileHeight} fill="none"
      strokeLinecap="round" strokeLinejoin="round">
      {sockets.map(socket => {
        const { id, bright, delay } = socket;
        const { path } = socket[layout];
        return (
          <g key={id} className={`${styles.route} ${highlight(id)}`}>
            <path d={path} className={styles.trace} stroke={bright ? "#f48a4a" : "#985832"} pathLength={1} />
            <path d={path} className={styles.pulse} style={{ animationDelay: `${delay}s` }} />
          </g>
        );
      })}
    </svg>
  );
}

export default function TechStack() {
  const board = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState<Tool | null>(null);
  const [preview, setPreview] = useState<Tool | null>(null);
  const active = preview ?? pinned;

  useEffect(() => {
    const element = board.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const chip = element.querySelector(`.${styles.chip}`);
    if (!chip) return;
    element.dataset.powered = "false";
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === element) {
          element.dataset.visible = String(entry.isIntersecting);
        } else if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) {
          element.dataset.powered = "true";
          observer.unobserve(chip);
        }
      }
    });
    observer.observe(element);
    observer.observe(chip);
    return () => observer.disconnect();
  }, []);

  function highlight(id: Tool) {
    if (!active) return "";
    return id === active ? styles.lit : styles.dim;
  }

  function clearTool() {
    setPreview(null);
    setPinned(null);
  }

  return (
    <section id="tech-stack" className={styles.stack} aria-labelledby="stack-heading"
      onKeyDown={event => { if (event.key === "Escape") clearTool(); }}>
      <div className={styles.frame} data-recede>
        <div className={styles.board} ref={board}>
          <h2 className={styles.heading} data-reveal="title" id="stack-heading">Tech <i>stack<span>.</span></i></h2>
          <div className={styles.circuit} data-reveal="scene">
            <Wiring layout="desktop" highlight={highlight} />
            <Wiring layout="mobile" highlight={highlight} />
            <Chip />
            {sockets.map(({ id, desktop, mobile }) => (
              <button key={id} data-tool={id} aria-label={tools[id].join(", ")} aria-pressed={pinned === id}
                className={`${styles.tool} ${highlight(id)}`}
                style={{
                  "--x": `${100 * desktop.x / 1672}%`, "--y": `${100 * desktop.y / 941}%`,
                  "--mx": `${mobile.x / 4}%`, "--my": `${100 * mobile.y / mobileHeight}%`,
                } as CSSProperties}
                onPointerEnter={event => { if (event.pointerType === "mouse") setPreview(id); }}
                onPointerLeave={() => setPreview(null)}
                onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setPreview(id); }}
                onBlur={() => setPreview(null)}
                onClick={() => { setPreview(null); setPinned(pinned === id ? null : id); }}>
                <span className={styles.icon}>
                  <ToolIcon id={id} />
                </span>
                <span className={styles.label}>{tools[id][0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
