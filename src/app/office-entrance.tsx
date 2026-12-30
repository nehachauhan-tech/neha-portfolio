"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./office.module.css";

type Phase = "waiting" | "playing" | "done";
const landingTime = 138 / 60;

// Some browsers can decode the video codec but discard its alpha channel.
function hasTransparency(video: HTMLVideoElement) {
  const sample = document.createElement("canvas");
  sample.width = sample.height = 1;
  const context = sample.getContext("2d");
  if (!context) return false;
  context.drawImage(video, 0, 0, 1, 1, 0, 0, 1, 1);
  return context.getImageData(0, 0, 1, 1).data[3] === 0;
}

export default function OfficeEntrance({ children }: { children: ReactNode }) {
  const clip = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>("waiting");
  const finished = phase === "done";

  useEffect(() => {
    if (finished) return;
    const video = clip.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let cancelled = false;
    let frame = 0;
    const finish = () => {
      if (cancelled) return;
      cancelled = true;
      setPhase("done");
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) finish();
    });
    let timeout = window.setTimeout(finish, 3500);

    async function start() {
      if (motion.matches || connection?.saveData || document.hidden || location.hash ||
          video.getBoundingClientRect().bottom <= 0) return finish();

      const useHevc = navigator.vendor.includes("Apple") && video.canPlayType('video/mp4; codecs="hvc1"');
      if (!useHevc && !video.canPlayType('video/webm; codecs="vp9"')) return finish();

      observer.observe(video);
      video.muted = true;
      video.src = `/hero/portrait-walk.${useHevc ? "mov" : "webm"}?v=5`;
      await video.play();
      if (cancelled) return;
      if (!hasTransparency(video)) return finish();
      window.clearTimeout(timeout);
      timeout = window.setTimeout(finish, 6000);
      setPhase("playing");

      // Let the decoder pace the animation. Only sync the cushion on contact.
      const checkLanding = () => {
        if (video.currentTime >= landingTime) video.dataset.landed = "true";
        else frame = requestAnimationFrame(checkLanding);
      };
      frame = requestAnimationFrame(checkLanding);
    }

    video.addEventListener("ended", finish);
    video.addEventListener("error", finish);
    frame = requestAnimationFrame(() => start().catch(finish));
    motion.addEventListener("change", finish);
    document.addEventListener("visibilitychange", finish);
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      cancelAnimationFrame(frame);
      video.removeEventListener("ended", finish);
      video.removeEventListener("error", finish);
      video.pause();
      observer.disconnect();
      motion.removeEventListener("change", finish);
      document.removeEventListener("visibilitychange", finish);
    };
  }, [finished]);

  return (
    <>
      <div className="office">
        <div className={styles.scene} data-entrance={phase} role="group"
          aria-label="Neha working on her laptop in her home office">
          {children}
          <video
            ref={clip}
            className={styles.frames}
            width={880}
            height={860}
            muted
            playsInline
            disablePictureInPicture
            preload="none"
            aria-hidden="true"
          />
        </div>
      </div>
      {phase === "playing" && (
        <button className={styles.control} type="button" onClick={() => setPhase("done")}>
          Skip intro
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 5l10 7-10 7zM19 5v14" />
          </svg>
        </button>
      )}
    </>
  );
}
