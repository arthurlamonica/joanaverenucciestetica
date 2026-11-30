"use client";

import Image from "next/image";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { type PointerEvent } from "react";
import { about, images, site } from "@/content/site";
import { Mask, Reveal, SplitHeading } from "./ui/Reveal";
import { Magnetic } from "./ui/Magnetic";
import { Float } from "./ui/Effects";

const pillarIcons = [
  <svg key="a" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="16" cy="11" r="5" /><path d="M6 28c1-6 5-9 10-9s9 3 10 9" /></svg>,
  <svg key="b" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1"><path d="M16 29C7 23 5 15 8 6c6 1 10 4 8 23Zm0 0c9-6 11-14 8-23-6 1-10 4-8 23Z" /></svg>,
  <svg key="c" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1"><path d="M16 3 6 7v8c0 7 4 11 10 14 6-3 10-7 10-14V7Z" /><path d="m11 16 3.5 3.5L21 13" /></svg>,
];

export function About() {
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 120, damping: 14 });
  const ry = useSpring(0, { stiffness: 120, damping: 14 });

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -12);
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12);
  };

  return (
    <section className="band about" id="sobre">
      <div className="wrap">
        <Float factor={0.03}>
          <div className="portrait" onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
            <div className="ln" />
            <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}>
              <Mask className="frame">
                <Image src={images.about.src} alt={images.about.alt} width={images.about.w} height={images.about.h} sizes="(max-width: 860px) 82vw, 430px" />
              </Mask>
            </motion.div>
            <span className="cap" aria-hidden="true">Joana</span>
          </div>
        </Float>
        <div>
          <Reveal className="eyebrow">{about.eyebrow}</Reveal>
          <SplitHeading text={about.title} em={about.titleEm} />
          <Reveal i={2}>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="lead">{p}</p>
            ))}
          </Reveal>
          <ul className="pillars">
            {about.pillars.map((p, i) => (
              <Reveal as="li" key={p} i={3 + i}>
                {pillarIcons[i]}
                {p}
              </Reveal>
            ))}
          </ul>
          <Reveal i={6}>
            <Magnetic href={site.instagram} variant="ghost">
              {about.cta}
              <ArrowUpRight strokeWidth={1.3} />
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
