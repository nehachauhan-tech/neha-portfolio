"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export default function MumbaiClock() {
  const [time, setTime] = useState<number | null>(null);

  useEffect(() => {
    const dialog = document.querySelector<HTMLDialogElement>("#resume");
    if (!dialog) return;
    let timer: number | undefined;
    const tick = () => setTime(Date.now());
    const sync = () => {
      window.clearInterval(timer);
      if (dialog.open) {
        tick();
        timer = window.setInterval(tick, 1000);
      }
    };
    dialog.addEventListener("toggle", sync);
    sync();
    return () => {
      dialog.removeEventListener("toggle", sync);
      window.clearInterval(timer);
    };
  }, []);

  if (time === null) return null;
  return <> · <time dateTime={new Date(time).toISOString()}>{formatter.format(time)} IST</time></>;
}
