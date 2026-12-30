"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export default function MumbaiClock({ initialTime }: { initialTime: number }) {
  const [time, setTime] = useState(initialTime);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <time dateTime={new Date(time).toISOString()}>{formatter.format(time)}</time>;
}
