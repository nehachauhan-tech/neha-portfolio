"use client";

import { useEffect } from "react";

// Older browsers get a timed entrance without a scroll listener. Leave the
// initial viewport alone, including a restored position or a direct link.
export default function ScrollFallback() {
  useEffect(() => {
    if (CSS.supports("(animation-timeline: view()) and (animation-range: cover 0% cover 25%)") ||
        !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.setAttribute("data-entering", "");
        else entry.target.removeAttribute("data-entering");
      }
    });
    const targets = document.querySelectorAll("[data-reveal]");
    for (const element of targets) {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    }
    return () => {
      observer.disconnect();
      for (const element of targets) element.removeAttribute("data-entering");
    };
  }, []);

  return null;
}
