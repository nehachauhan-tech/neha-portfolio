"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const enabled = window.matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    let scroll: Lenis | undefined;
    let disposed = false;

    async function sync() {
      if (!enabled.matches) {
        scroll?.destroy();
        scroll = undefined;
        return;
      }

      const { default: Lenis } = await import("lenis");
      if (disposed || !enabled.matches || scroll) return;
      scroll = new Lenis({
        autoRaf: true,
        lerp: .13,
        syncTouch: false,
        prevent: element => element.matches("dialog, textarea"),
      });
    }

    // End wheel momentum before a click, keyboard action or history navigation
    // moves focus or starts a native anchor scroll.
    function interrupt() {
      if (scroll?.isScrolling === "smooth") scroll.reset();
    }

    void sync();
    enabled.addEventListener("change", sync);
    window.addEventListener("pointerdown", interrupt, true);
    window.addEventListener("keydown", interrupt, true);
    window.addEventListener("popstate", interrupt);
    return () => {
      disposed = true;
      enabled.removeEventListener("change", sync);
      window.removeEventListener("pointerdown", interrupt, true);
      window.removeEventListener("keydown", interrupt, true);
      window.removeEventListener("popstate", interrupt);
      scroll?.destroy();
    };
  }, []);

  return null;
}
