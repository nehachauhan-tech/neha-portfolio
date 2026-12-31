import AboutScene from "./about-scene";
import { OpenPanel } from "./panels";
import { contacts } from "./contacts";
import { author, role } from "./site";
import styles from "./about.module.css";

const services = [
  ["Web Development", "I build web apps with the PERN stack, using PostgreSQL, Express, React and Node.js."],
  ["Mobile Apps", "I build mobile apps with React Native, connect them to APIs and manage releases."],
  ["AI Content & Tips", "I show how to turn a rough idea into a post with Claude or Gemini, from the first prompt to the final edit."],
  ["AI & Automation", "I use Python and n8n to connect apps and automate repetitive tasks."],
  ["Freelance Projects", "I help clients launch new sites, speed up existing ones and make them easier to use on mobile."],
];

function ContactDock() {
  return (
    <nav className={styles.dock} data-reveal="up" aria-label="Contact Neha">
      {Object.entries(contacts).map(([name, href]) => (
        <a key={name} href={href} data-icon={name} target={name === "Email" ? undefined : "_blank"}
          rel="noopener noreferrer">
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {name === "Email" ? <path fill="currentColor" d="M1 5h22L12 14zM1 7l11 9L23 7v12H1Z" />
                : <use href={`/about/social.svg#${name.toLowerCase()}`} />}
            </svg>
          </span>
          {name}
        </a>
      ))}
    </nav>
  );
}

export default function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-heading" tabIndex={-1}>
      <div className={styles.layout} data-recede>
        <div className={styles.title} data-reveal="title">
          <h2 id="about-heading">About <i>me<span>.</span></i></h2>
          <div><span>{author}</span><span>Mumbai, India</span></div>
        </div>
        <AboutScene />
        <div className={styles.bio} data-reveal="left">
          <h3><span>{role}</span></h3>
          <p>I’m Neha, a software engineer based in Mumbai with a passion for creating websites, mobile apps, and AI-powered solutions. Alongside my professional work, I take on freelance projects to help people bring their ideas to life.</p>
          <p>Beyond coding, I love exploring new AI tools and sharing what I learn on Instagram through practical tips, tutorials, and creative ways to use AI in everyday life.</p>
          <OpenPanel panel="resume" className={styles.resume}>
            View résumé
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"
              fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 17 17 3M5 3h12v12" />
            </svg>
          </OpenPanel>
        </div>
        <div className={styles.services} data-reveal="right">
          <h3>What I do</h3>
          {services.map(([name, description]) => (
            <details key={name} name="about-service">
              <summary>{name}</summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
        <ContactDock />
      </div>
    </section>
  );
}
