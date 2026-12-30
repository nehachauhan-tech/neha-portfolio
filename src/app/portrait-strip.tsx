"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

function lift(event: PointerEvent<HTMLImageElement>) {
  if (event.pointerType === "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Complete the lift even on a short tap, without intercepting vertical scrolling.
  event.currentTarget.animate(
    [
      { transform: "none" },
      { transform: "translateY(-4%) scale(1.035)", offset: 0.35 },
      { transform: "none" },
    ],
    { duration: 750, easing: "ease-in-out" },
  );
}

export default function PortraitStrip({ name, width, height }: {
  name: string;
  width: number;
  height: number;
}) {
  return (
    <Image src={`/about/${name}.webp`} width={width} height={height}
      alt="" unoptimized draggable={false} onPointerDown={lift} />
  );
}
