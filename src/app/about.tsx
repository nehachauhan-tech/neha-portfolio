import AboutScene from "./about-scene";
import { OpenPanel } from "./panels";
import { contacts } from "./contacts";
import styles from "./about.module.css";

const services = [
  ["Web Development", "I build responsive websites with React and Next.js, backed by Node.js APIs."],
  ["App Development", "I connect apps to backend services and manage releases."],
  ["Freelance Projects", "I work with clients to turn an idea into a website or app."],
  ["AI Content Creation", "I use generative AI to create visuals and content for the web."],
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
          <div><span>Neha Chauhan</span><span>Mumbai, India</span></div>
        </div>
        <AboutScene />
        <div className={styles.bio} data-reveal="left">
          <h3><span>Full Stack Developer</span></h3>
          <p>I’m Neha, a full stack developer based in Mumbai. At Screenplayers, I build Node.js APIs and deploy services on AWS.</p>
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
