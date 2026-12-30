import Image from "next/image";
import { connection } from "next/server";
import { Suspense } from "react";
import ScrollFallback from "./scroll-fallback";
import SmoothScroll from "./smooth-scroll";
import MumbaiClock from "./mumbai-clock";
import About from "./about";
import TechStack from "./tech-stack";
import Office from "./office";
import { PanelDialog } from "./panels";
import { github, projects } from "./projects";
import ProjectPlayer from "./project-player";
import Experience from "./experience";
import Contact from "./contact";
import { contacts, email } from "./contacts";

async function LocalTime() {
  await connection();
  return <MumbaiClock initialTime={new Date().getTime()} />;
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="1em" height="1em" fill="none"
      stroke="currentColor" strokeWidth="2.2">
      <path d="M4 16 16 4M4 4h12v12" />
    </svg>
  );
}

function Details() {
  return (
    <PanelDialog id="resume" title="Neha Chauhan">
      <p>Full Stack Developer · Mumbai, India · <Suspense fallback="Local time"><LocalTime /></Suspense> IST</p>
      <div className="links">
        <a href={github}>GitHub <Arrow /></a>
        <a href={contacts.LinkedIn}>LinkedIn <Arrow /></a>
        <a href={contacts.Email}>{email} <Arrow /></a>
      </div>
      <section>
        <h3>Experience</h3>
        <p><strong>Software Developer · Screenplayers Private Limited</strong><br />Jun 2026 – Present</p>
        <p>Build Node.js and Express APIs, deploy services on AWS with Docker, Kubernetes and Terraform, and manage app releases.</p>
        <p><strong>Full Stack Developer Intern · Bizmet Service Private Ltd</strong><br />Nov 2025 – Jan 2026</p>
        <p>Implemented JWT authentication and optimized database queries for REST APIs.</p>
        <p><strong>Frontend Developer Intern · Softvolt Company</strong><br />Aug 2024 – Oct 2024</p>
        <p>Built responsive interfaces, integrated APIs and fixed cross-browser rendering issues.</p>
      </section>
      <section>
        <h3>Technical skills</h3>
        <p>JavaScript, TypeScript, Python, React, Next.js, Node.js, PostgreSQL, MongoDB, Supabase, AWS, Gemini API and OpenAI API</p>
      </section>
      <section>
        <h3>Projects</h3>
        <div className="links">
          {projects.map((project) => (
            <a key={project.repo} href={project.demo}>{project.name} <Arrow /></a>
          ))}
        </div>
      </section>
      <section>
        <h3>Education</h3>
        <p>B.Tech in Computer Science, 2022 – 2026<br />Sri Balaji College of Engineering and Technology, Jaipur</p>
      </section>
    </PanelDialog>
  );
}

export default function Home() {
  return (
    <main>
      <div className="opening" id="top">
        <div className="hero" data-recede>
          <header>
            <Image className="logo" src="/hero/nc-transparent.png" alt="NC" width={160} height={160} unoptimized preload />
          </header>
          <div className="intro">
            <p className="role">Full Stack Developer</p>
            <h1>Neha <i>Chauhan<span>.</span></i></h1>
            <p className="summary">I build web apps with<br /> Next.js, Node.js and AI.</p>
          </div>
          <Office />
          <div className="location">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.75" />
            </svg>
            Mumbai, India
          </div>
        </div>
      </div>
      <About />
      <TechStack />
      <ProjectPlayer />
      <Experience />
      <Contact />
      <Details />
      <SmoothScroll />
      <ScrollFallback />
    </main>
  );
}
