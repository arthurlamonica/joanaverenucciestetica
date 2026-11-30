"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { benefits } from "@/content/site";
import { SplitHeading, useReveal } from "./ui/Reveal";
import { vars } from "@/lib/css";

const icons: Record<(typeof benefits)[number]["icon"], ReactNode> = {
  individuality: (
    <>
      <circle pathLength={1} cx="22" cy="22" r="17" />
      <path pathLength={1} d="M22 10c-6 0-10 5-10 11 0 7 3 11 3 15M22 16c-3 0-5 2-5 6 0 6 2 10 4 13M22 22c0 6 2 10 5 13M27 15c2 2 3 4 3 7 0 3 0 6 1 8" />
    </>
  ),
  nature: (
    <>
      <path pathLength={1} d="M8 38C8 20 18 8 38 6c0 20-12 30-30 32Z" />
      <path pathLength={1} d="M8 38 28 16" />
    </>
  ),
  care: <path pathLength={1} d="M22 37S6 28 6 17a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 11-16 20-16 20Z" />,
  responsibility: (
    <>
      <path pathLength={1} d="M22 5 8 10v11c0 9 6 15 14 18 8-3 14-9 14-18V10Z" />
      <path pathLength={1} d="m15 22 5 5 9-10" />
    </>
  ),
};

export function Benefits() {
  const spot = useRef<HTMLDivElement>(null);
  const [gridRef, on] = useReveal<HTMLDivElement>();

  const light = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    spot.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
    spot.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="band ben" id="diferenciais" onPointerMove={light}>
      <div className="spot" ref={spot} />
      <div className="wrap">
        <SplitHeading text="Um cuidado que vai além da" em="estética." />
        <div className={`ben-grid ${on ? "in" : ""}`} ref={gridRef}>
          {benefits.map((b, i) => (
            <div className="bi" key={b.title} style={vars({ "--i": i })}>
              <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {icons[b.icon]}
              </svg>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
