"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contacts, email } from "./contacts";
import styles from "./contact.module.css";

function Handset() {
  const rig = useRef<HTMLDivElement>(null);
  function replay() {
    for (const animation of rig.current!.getAnimations({ subtree: true })) {
      animation.currentTime = 0;
      animation.play();
    }
  }

  return (
    <div className={styles.rig} ref={rig}>
      <svg className={styles.phone} viewBox="-300 0 600 900" aria-hidden="true">
        <defs>
          <clipPath id="handset-outline">
            <path d="M187 274L199 275L198 283Q219 275 256 295C295 310 288 378 263 408
              Q244 433 204 425C181 477 196 623 221 672C268 656 305 696 309 742
              Q313 801 264 814Q229 832 196 805C159 780 172 764 157 726
              C121 620 112 434 141 354Q152 304 185 290Z" />
          </clipPath>
          <linearGradient id="wire">
            <stop stopColor="#37040c" />
            <stop offset=".27" stopColor="#7d232e" />
            <stop offset=".43" stopColor="#af5957" />
            <stop offset=".64" stopColor="#5b111a" />
            <stop offset="1" stopColor="#31020c" />
          </linearGradient>
          <radialGradient id="handset-shadow">
            <stop stopColor="#461009" stopOpacity=".24" />
            <stop offset="1" stopColor="#461009" stopOpacity="0" />
          </radialGradient>
          <path id="cable" d="M0 -18 c-42 11 42 16.5 0 27.5 -42 11 42 16.5 0 27.5
            -42 11 42 16.5 0 27.5 -42 11 42 16.5 0 27.5
            -42 11 42 16.5 0 27.5 -42 11 42 16.5 0 27.5 Q-5 170 0 197" />
        </defs>
        <ellipse className={styles.shadow} cx="-14" cy="778" rx="123" ry="12" fill="url(#handset-shadow)" />
        <g className={styles.swing}>
          <g className={styles.cord} strokeLinecap="round" fill="none">
            <use href="#cable" stroke="#400910" strokeWidth="10" />
            <use href="#cable" stroke="url(#wire)" strokeWidth="7.5" transform="translate(-.65)" />
          </g>
          <g className={styles.drop}>
            <g transform="translate(-193 -80)">
              <image href="/contact/receiver.webp" x="110" y="260" width="214" height="570" clipPath="url(#handset-outline)" />
            </g>
            <path className={styles.ring} d="M-75 200l-17-20 M-93 230l-31-5 M-95 261l-22 10"
              stroke="var(--orange)" fill="none" strokeWidth="6.5" strokeLinecap="round" />
          </g>
        </g>
      </svg>
      <button type="button" className={styles.replay} aria-label="Replay telephone drop" onClick={replay} />
    </div>
  );
}

function EmailAddress() {
  const address = useRef<HTMLAnchorElement>(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(""), 2200);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback("Copied");
    } catch {
      window.getSelection()?.selectAllChildren(address.current!);
      setFeedback("Select Copy");
    }
  }

  return (
    <div className={styles.address}>
      <a ref={address} href={contacts.Email}>{email}</a>
      <button type="button" onClick={copy} aria-label="Copy email address">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.6" aria-hidden="true">
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1" />
        </svg>
      </button>
      <span role="status">{feedback}</span>
    </div>
  );
}

function Postcard() {
  const [draft, setDraft] = useState("");
  const [feedback, setFeedback] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
  const nameField = useRef<HTMLInputElement>(null);

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name")).trim();
    const message = String(fields.get("message")).trim();
    const body = `${message}\r\n\r\n${name}\r\n${fields.get("email")}`;
    setDraft(body);
    setFeedback("");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent("Portfolio enquiry from " + name)}&body=${encodeURIComponent(body)}`;
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setFeedback("Message copied");
    } catch {
      preview.current?.select();
      setFeedback("Select Copy to copy the message");
    }
  }

  return (
    <div className={styles.card} data-reveal="right" data-draft={!!draft}>
      <Image className={styles.stamp} src="/contact/stamp.svg" alt="" width={91} height={76} unoptimized />
      <form onSubmit={compose} method="post" aria-label="Leave a message" inert={!!draft}>
        <h3>Leave a<br /><em>message.</em></h3>
        <label>
          <input name="name" ref={nameField} autoComplete="name" placeholder=" " required maxLength={90} pattern=".*\S.*" />
          <span>Your name</span>
        </label>
        <label>
          <input type="email" name="email" autoComplete="email" placeholder=" " required maxLength={254} />
          <span>Email address</span>
        </label>
        <label>
          <textarea name="message" placeholder=" " required maxLength={1500}
            onChange={event => {
              const field = event.currentTarget;
              field.setCustomValidity(field.value.trim() ? "" : "Please enter your message.");
            }} />
          <span>Message</span>
        </label>
        <button className={styles.send} type="submit" aria-describedby="email-hint">
          Send message
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
            strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10.5 21 3l-7.5 18-3.3-7.2L3 10.5Zm7.2 3.3L21 3" />
          </svg>
        </button>
        <p id="email-hint" className={styles.hint}>Opens your email app</p>
      </form>
      {draft && (
        <div className={styles.draft}>
          <h3>Draft<br /><em>ready.</em></h3>
          <p role="status">Finish sending in your email app, or copy the message and email it to <a href={contacts.Email}>{email}</a>.</p>
          <textarea ref={preview} readOnly value={draft} aria-label="Your email draft" />
          <div>
            <button className={styles.send} type="button" onClick={copyDraft}>Copy message</button>
            <button type="button" autoFocus onClick={() => {
              setDraft("");
              requestAnimationFrame(() => nameField.current?.focus({ preventScroll: true }));
            }}>Edit</button>
          </div>
          <p className={styles.hint} role="status">{feedback}</p>
        </div>
      )}
    </div>
  );
}

export default function Contact() {
  const section = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setVisible(false);
      else if (entry.intersectionRatio >= .2) setVisible(true);
    }, { threshold: [0, .2] });
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} className={styles.contact} id="contact" aria-labelledby="contact-title" data-visible={visible}>
      <div className={styles.stage}>
        <div className={styles.layout}>
          <div className={styles.intro} data-reveal="left">
            <p className={styles.kicker}>Get in touch</p>
            <h2 id="contact-title">Let’s <em>talk<span>.</span></em></h2>
            <EmailAddress />
            <div className={styles.links}>
              <a href={contacts.WhatsApp}>WhatsApp ↗</a>
              <a href={contacts.LinkedIn}>LinkedIn ↗</a>
            </div>
          </div>
          <Handset />
          <Postcard />
          <footer className={styles.footer} data-reveal="footer">
            <div>
              <Image src="/hero/nc-transparent.png" width={160} height={160} unoptimized alt="NC" />
              <a href={contacts.GitHub}>GitHub ↗</a>
              <a href={contacts.Instagram}>Instagram ↗</a>
            </div>
            <p>Mumbai, India</p>
            <a href="#top">Back to top ↑</a>
          </footer>
        </div>
      </div>
    </section>
  );
}
