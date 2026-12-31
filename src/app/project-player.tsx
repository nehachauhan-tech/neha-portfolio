"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { github, projects } from "./projects";
import styles from "./project-player.module.css";

type Mode = "folder" | "playing" | "paused" | "ended";

const icons = {
  arrow: <path d="M4 20 20 4M4 4h16v16" strokeWidth="2.3" />,
  play: <path fill="currentColor" d="M6 4.75Q6 2.4 8 3.6L21 11.1Q22.6 12 21 13L8 20.4Q6 21.6 6 19.25Z" />,
  pause: <path fill="currentColor" d="M5 4h5v16H5zM14 4h5v16h-5z" />,
  skip: <path d="M2 12 12 5v6.5L22 5v14l-10-6.5V19Z" fill="currentColor" strokeLinejoin="round" />,
  replay: <path d="M3 11A9 9 0 1 1 5 18M3 4V11H10" />,
  code: <path d="M7 7 2 12l5 5M17 7l5 5-5 5M14 4l-4 16" strokeLinecap="round" />,
  expand: <path d="M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14" />,
  folder: <path d="M3 7V5Q3 4 5 4H10L13 7H20Q22 7 22 9V18Q22 20 20 20H5Q3 20 3 18V7Z" />,
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none">
      {icons[name]}
    </svg>
  );
}

function Folder({ active, select, play }: {
  active: number;
  select: (index: number) => void;
  play: () => void;
}) {
  const project = projects[active];
  return (
    <>
      <div className={styles.back} />
      {projects.map((item, i) => (
        <button key={item.id} className={styles.card}
          data-pos={(i - active + projects.length + 1) % projects.length - 1}
          aria-label={i === active ? "Play " + item.name : "Select " + item.name}
          onClick={() => i === active ? play() : select(i)}>
          <Image src={"/projects/" + item.id + "-hero.jpg"} width={1440} height={900}
            sizes="(max-width: 760px) 50vw, (max-aspect-ratio: 6/5) 310px, 27vw"
            alt="" draggable={false} />
        </button>
      ))}
      <div className={styles.front}>
        <div className={styles.glass} style={{ clipPath: "url(#project-pocket)" }} />
        <svg aria-hidden="true" className={styles.rim} viewBox="0 0 1 1" preserveAspectRatio="none">
          <defs>
            <path id="pocket-edge" d="M0 .09 Q0 0 .055 0 H.562 Q.59 0 .613 .039 L.792 .30 Q.808 .331 .836 .331 H.945 Q1 .331 1 .421 V.91 Q1 1 .945 1 H.055 Q0 1 0 .91Z" />
            <clipPath id="project-pocket" clipPathUnits="objectBoundingBox"><use href="#pocket-edge" /></clipPath>
            <linearGradient id="pocket-shine" x1="0" y1="0" x2=".25" y2="1">
              <stop stopColor="white" />
              <stop offset=".65" stopColor="#fffcf6" stopOpacity=".86" />
              <stop offset="1" stopColor="#eddfd3" stopOpacity=".65" />
            </linearGradient>
          </defs>
          <use href="#pocket-edge" fill="none" stroke="url(#pocket-shine)" strokeWidth=".006" />
        </svg>
        <div className={styles.label}>
          <div><h3>{project.name}</h3><p>{project.tools}</p></div>
          <a className={styles.stamp} href={github + "/" + project.repo} target="_blank" rel="noopener"
            aria-label={"View source for " + project.name} title="View source on GitHub">
            <Icon name="code" />
          </a>
        </div>
      </div>
    </>
  );
}

export default function ProjectPlayer() {
  const [active, setActive] = useState(1);
  const [mode, setMode] = useState<Mode>("folder");
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const project = projects[active];
  const open = mode !== "folder";
  const playing = mode === "playing";
  const shot = "/projects/" + project.id + "-full.jpg";
  const player = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const travel = useRef(0);
  const dragging = useRef(false);

  // Only the screenshot and range input need updates on animation frames.
  function seek(value: number) {
    const fraction = Math.max(0, Math.min(1, value));
    progress.current = fraction;
    if (image.current) image.current.style.transform = "translateY(" + (-travel.current * fraction) + "px)";
    if (slider.current) {
      const percent = Math.round(fraction * 100) + "%";
      slider.current.value = String(Math.round(fraction * 1000));
      slider.current.style.setProperty("--progress", percent);
      slider.current.setAttribute("aria-valuetext", percent);
    }
  }

  useEffect(() => {
    const shot = image.current;
    const frame = shot?.parentElement;
    if (!shot || !frame) return;
    const resize = new ResizeObserver(() => {
      travel.current = Math.max(0, shot.offsetHeight - frame.clientHeight);
      seek(progress.current);
    });
    resize.observe(frame);
    resize.observe(shot);
    return () => resize.disconnect();
  }, [active, open, failed]);

  useEffect(() => {
    if (!playing || !ready) return;
    // Let the expanded preview settle before scrolling away from its headline.
    let last = performance.now() + (progress.current === 0 ? 1100 : 0);
    let request: number;
    function step(now: number) {
      if (now > last) {
        if (!dragging.current) seek(progress.current + Math.min(80, now - last) / (project.seconds * 1000));
        last = now;
      }
      if (progress.current === 1) setMode("ended");
      else request = requestAnimationFrame(step);
    }
    request = requestAnimationFrame(step);
    return () => cancelAnimationFrame(request);
  }, [playing, ready, project]);

  useEffect(() => {
    const element = player.current;
    if (!playing || !element) return;
    const onHide = () => { if (document.hidden) setMode("paused"); };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setMode("paused");
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      observer.disconnect();
    };
  }, [playing]);

  function select(index: number) {
    const next = (index + projects.length) % projects.length;
    if (next === active) return;
    setActive(next);
    setReady(false);
    setFailed(false);
    seek(0);
    if (open && !playing) setMode("paused");
  }

  function toggle() {
    if (mode === "ended") seek(0);
    if (failed) {
      setFailed(false);
      setReady(false);
    }
    setMode(playing ? "paused" : "playing");
  }

  function close() {
    setMode("folder");
    setReady(false);
    setFailed(false);
    seek(0);
    playButton.current?.focus({ preventScroll: true });
  }

  function expand() {
    if (playing) setMode("paused");
    dialog.current?.showModal();
    const container = scroll.current;
    if (container) {
      container.scrollTop = progress.current * (container.scrollHeight - container.clientHeight);
      container.focus({ preventScroll: true });
    }
  }

  function syncPreview() {
    const container = scroll.current;
    if (!container) return;
    const length = container.scrollHeight - container.clientHeight;
    if (dialog.current?.open && length > 0) {
      seek(container.scrollTop / length);
      setMode(progress.current === 1 ? "ended" : "paused");
    }
  }

  const action = playing ? "Pause" : mode === "ended" ? "Replay" : failed ? "Retry" : open ? "Resume" : "Play";
  const label = action + " " + project.name + " preview";

  return (
    <section id="projects" className={styles.projects} aria-labelledby="projects-heading" tabIndex={-1}>
      <div className={styles.frame} data-recede>
        <div className={styles.layout} data-playing={playing}>
          <div className={styles.title} data-reveal="title">
            <h2 id="projects-heading">Selected <i>projects<span>.</span></i></h2>
          </div>
          <div className={styles.list} role="group" aria-label="Choose a project">
            {projects.map((item, i) => (
              <button className={styles.row} data-reveal="left" key={item.id} aria-pressed={active === i} onClick={() => select(i)}>
                <span className={styles.num} aria-hidden="true">0{i + 1}</span>
                <Image src={"/projects/" + item.id + "-hero.jpg"} width={1440} height={900} sizes="100px" alt="" />
                <strong>{item.name}</strong>
                <span className={styles.indic} aria-hidden="true">
                  {active === i ? <><span /><span /><span /><span /><span /></> : <Icon name="arrow" />}
                </span>
              </button>
            ))}
          </div>
          <div className={styles.player} data-reveal="scene" ref={player} data-open={open} role="group" aria-label="Project player">
            <div className={styles.stage}>
              <div className={styles.box} inert={open}>
                <Folder active={active} select={select} play={() => {
                  playButton.current?.focus({ preventScroll: true });
                  toggle();
                }} />
              </div>
              <div className={styles.viewer} inert={!open}>
                {open && !failed && (
                  <button className={styles.scroller} tabIndex={-1} aria-label={label + " on screenshot"} onClick={toggle}>
                    <Image key={shot} src={shot} ref={image} loading="eager" unoptimized alt=""
                      width={1440} height={project.height} draggable={false}
                      onLoad={() => setReady(true)} onError={() => { setMode("paused"); setFailed(true); }} />
                  </button>
                )}
                {open && !ready && <p role="status">{failed ? "Preview unavailable. Press Play to retry." : "Loading preview…"}</p>}
                {ready && <button className={styles.expand} onClick={expand} aria-haspopup="dialog"
                  aria-label="Expand screenshot to scroll manually"><Icon name="expand" /></button>}
              </div>
            </div>
            <div className={styles.controls}>
              <div className={styles.now}>
                <strong>{project.name}</strong>
                <button onClick={close}><Icon name="folder" />Back to folder</button>
              </div>
              <input className={styles.scrub} ref={slider} type="range" min="0" max="1000" defaultValue="0"
                aria-label="Preview progress" aria-valuetext="0%"
                onPointerDown={event => {
                  dragging.current = true;
                  event.currentTarget.setPointerCapture(event.pointerId);
                }}
                onLostPointerCapture={() => { dragging.current = false; }}
                onChange={event => {
                  const value = event.currentTarget.valueAsNumber / 1000;
                  seek(value);
                  if (value === 1) setMode("ended");
                  else if (!playing) setMode("paused");
                }} />
              <div className={styles.transport}>
                <button aria-label="Previous project" onClick={() => select(active - 1)}><Icon name="skip" /></button>
                <button className={styles.play} ref={playButton} aria-label={label} title={label} onClick={toggle}>
                  <Icon name={playing ? "pause" : mode === "ended" ? "replay" : "play"} />
                </button>
                <button aria-label="Next project" onClick={() => select(active + 1)}><Icon name="skip" /></button>
              </div>
            </div>
            <div className={styles.hint} aria-hidden="true">
              press play
              <svg viewBox="0 0 112 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3 2Q28 41 105 23M89 15 107 22 95 36" />
              </svg>
            </div>
            <p className={styles.sr} role="status">
              {project.name} {open ? mode : "selected"}. {project.description}
            </p>
          </div>
          <div className={styles.links} data-reveal="up">
            <a href={project.demo} aria-label={"Live demo for " + project.name} target="_blank" rel="noopener">Live demo <Icon name="arrow" /></a>
            <a href={github + "/" + project.repo} aria-label={"GitHub for " + project.name} target="_blank" rel="noopener">GitHub <Icon name="arrow" /></a>
            <Link href={"/projects/" + project.id} aria-label={"Project details for " + project.name}>Details <Icon name="arrow" /></Link>
          </div>
        </div>
      </div>
      <dialog className={styles.dialog} ref={dialog} aria-label={project.name + " full screenshot"}>
        <div className={styles.toolbar}>
          <strong>{project.name}</strong>
          <button onClick={() => dialog.current?.close()} aria-label="Close expanded preview">✕</button>
        </div>
        <div className={styles.scroll} tabIndex={0} ref={scroll} onScroll={syncPreview}>
          {ready && <Image src={shot} alt={project.name + " homepage"} width={1440} height={project.height} unoptimized />}
        </div>
      </dialog>
    </section>
  );
}
