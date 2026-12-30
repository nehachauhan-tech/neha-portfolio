"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./experience.module.css";

const roles = [
  {
    dates: "Jun 2026 – Present", title: "Software Developer",
    company: "Screenplayers Private Limited", city: "Mumbai", image: "gateway-of-india",
    description: "I build Node.js and Express APIs, deploy services on AWS and manage app releases for the company’s in-house operating system.",
  },
  {
    dates: "Nov 2025 – Jan 2026", title: "Full Stack Developer Intern",
    company: "Bizmet Service Private Ltd", city: "Jaipur", image: "jal-mahal",
    description: "I added JWT authentication across application modules and tuned database queries to make REST APIs respond faster under load.",
  },
  {
    dates: "Aug 2024 – Oct 2024", title: "Frontend Developer Intern",
    company: "Softvolt Company", city: "Jaipur", image: "hawa-mahal",
    description: "I built responsive interfaces, connected them to REST APIs and fixed layouts that rendered differently across browsers.",
  },
];

const icons = {
  pin: <><path d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z" /><circle cx="12" cy="9" r="2.75" /></>,
  arrow: <path d="M2 12H22m-8-8 8 8-8 8" />,
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

const markings = (
  <>
    {Array.from({ length: 180 }, (_, i) => (
      <path key={i} transform={`rotate(${i * 2} 300 300)`} stroke="currentColor"
        d={i % 5 ? "M300 37V30" : "M300 37V20"} strokeWidth={i % 5 ? 1 : 2} />
    ))}
    {["N", "30", "60", "E", "120", "150", "S", "210", "240", "W", "300", "330"].map((label, i) => (
      <text key={label} x="300" y="14" transform={`rotate(${i * 30} 300 300)`}>{label}</text>
    ))}
  </>
);

export default function Experience() {
  const section = useRef<HTMLElement>(null);
  const drag = useRef<number | null>(null);
  const [scene, setScene] = useState({ role: 0, turn: 0 });
  const [visible, setVisible] = useState(false);
  const job = roles[scene.role];

  useEffect(() => {
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.3;
      update();
    }, { threshold: 0.3 });
    observer.observe(section.current!);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  function chooseRole(role: number) {
    if (role < 0 || role >= roles.length || role === scene.role) return;
    setScene({ role, turn: role > scene.role ? 1 : -1 });
  }

  function step(direction: number) {
    chooseRole(scene.role + direction);
  }

  return (
    <section ref={section} id="experience" aria-labelledby="experience-heading" className={styles.experience}
      data-visible={visible}>
      <div className={styles.frame} data-recede>
        <h2 data-reveal="title" id="experience-heading">Experience<span>.</span></h2>
        <div className={styles.compass}>
          <div className={styles.scope} data-reveal="compass" role="slider" tabIndex={0} aria-label="Career role"
            aria-valuemin={1} aria-valuemax={roles.length} aria-valuenow={scene.role + 1}
            aria-valuetext={`${job.company}, ${job.city}`}
            onKeyDown={event => {
              switch (event.key) {
                case "Home": chooseRole(0); break;
                case "End": chooseRole(roles.length - 1); break;
                case "ArrowLeft": case "ArrowDown": step(-1); break;
                case "ArrowRight": case "ArrowUp": step(1); break;
                default: return;
              }
              event.preventDefault();
            }}
            onPointerDown={event => {
              if (!event.isPrimary || event.button !== 0) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              drag.current = event.clientX;
            }}
            onPointerCancel={() => { drag.current = null; }}
            onPointerUp={event => {
              if (!event.isPrimary || drag.current === null) return;
              const distance = event.clientX - drag.current;
              drag.current = null;
              if (Math.abs(distance) > 20) step(distance < 0 ? 1 : -1);
            }}>
            <svg className={styles.dial} viewBox="0 0 600 600" aria-hidden="true"
              style={{ transform: `rotate(${scene.role * 360 / roles.length}deg)` }}>{markings}</svg>
            <div className={styles.needle} />
            <div className={styles.glass} data-turn={scene.turn}>
              {roles.map((role, i) => (
                <Image className={styles.landmark} key={role.image} data-active={scene.role === i}
                  src={`/experience/${role.image}.webp`} width={2172} height={724}
                  unoptimized alt="" draggable={false} />
              ))}
            </div>
          </div>
          <p className={styles.caption} data-reveal="up"><Icon name="pin" />{job.city}</p>
        </div>
        <div className={styles.details} data-reveal="right" aria-live="polite" aria-atomic="true">
          <div key={job.company}>
            <p className={styles.dates}>{job.dates}</p>
            <h3>{job.title}</h3>
            <p className={styles.company}>{job.company}</p>
            <p className={styles.bio}>{job.description}</p>
          </div>
        </div>
        <div className={styles.arrows} data-reveal="up">
          <button aria-label="Previous role" disabled={scene.role === 0} onClick={() => step(-1)}><Icon name="arrow" /></button>
          <button aria-label="Next role" disabled={scene.role === roles.length - 1} onClick={() => step(1)}><Icon name="arrow" /></button>
        </div>
      </div>
    </section>
  );
}
