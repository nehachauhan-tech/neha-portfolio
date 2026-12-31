import Image from "next/image";
import { ProfileData } from "./structured-data";
import { author, homeDescription, homeTitle, pageMetadata, role, skills } from "./site";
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
import { roles } from "./work-history";
import Contact from "./contact";
import { contacts, email } from "./contacts";

export const metadata = pageMetadata(homeTitle, homeDescription, "/", {
  url: "/neha-chauhan.jpg", width: 1200, height: 630,
  alt: "Neha Chauhan, software engineer in Mumbai, working on a laptop in her home office",
});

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
    <PanelDialog id="resume" title={author}>
      <p><strong>{role}</strong> · Mumbai, India<MumbaiClock /></p>
      <p>I use the PERN stack for web apps and React Native for mobile apps.
        I deploy services on AWS and automate AI workflows with n8n.</p>
      <div className="links">
        <a href={github}>GitHub <Arrow /></a>
        <a href={contacts.LinkedIn}>LinkedIn <Arrow /></a>
        <a href={contacts.Email}>{email} <Arrow /></a>
      </div>
      <section>
        <h3>Experience</h3>
        {roles.map(job => (
          <div className="resume-job" key={job.company}>
            <h4>{job.title}</h4>
            <p>{job.company} · {job.city}</p>
            <p>{job.dates}</p>
            <ul>
              {job.responsibilities.map(task => <li key={task}>{task}</li>)}
            </ul>
          </div>
        ))}
      </section>
      <section>
        <h3>Technical skills</h3>
        <dl>
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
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
      <ProfileData />
      <div className="opening" id="top">
        <div className="hero" data-recede>
          <header>
            <Image className="logo" src="/hero/nc-transparent.png" alt="NC" width={160} height={160} unoptimized preload />
          </header>
          <div className="intro">
            <p className="role">{role}</p>
            <h1>Neha <i>Chauhan<span>.</span></i></h1>
            <p className="summary">I turn your ideas into websites and apps people enjoy using.</p>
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
