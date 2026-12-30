"use client";

import { useEffect, useRef, useState } from "react";

export function KeyboardHero({ children }: { children: React.ReactNode }) {
  const area = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    Promise.all([import("@/lib/keyboard"), document.fonts.ready])
      .then(([{ mountKeyboard }]) => {
        if (gone || !area.current || !canvas.current) return;
        stop = mountKeyboard(canvas.current, area.current, still);
        setState("ready");
      })
      .catch(() => !gone && setState("failed"));
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return (
    <div ref={area} className={`hero hero-${state}`}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="hero-shade" />
      <div className="hero-text wrap">{children}</div>
    </div>
  );
}
