"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Star } from "lucide-react";
import { hero, images, site } from "@/content/site";
import { ratingLabel, ratingText } from "@/lib/links";
import { Mask, Reveal, SplitHeading } from "./ui/Reveal";
import { Magnetic } from "./ui/Magnetic";
import { Float, useScrollPhysics } from "./ui/Effects";
import { useUI } from "./ui/Providers";

export function Hero() {
  const { openBooking } = useUI();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const { velocity } = useScrollPhysics();
  const skewTarget = useTransform(velocity, [-2500, 2500], [3.5, -3.5], { clamp: true });
  const skewY = useSpring(skewTarget, { stiffness: 120, damping: 20 });

  return (
    <section className="hero" id="inicio" ref={ref}>
      <Float factor={-0.12} className="orb a" />
      <Float factor={0.18} className="orb b" />
      <div className="wrap">
        <div>
          <Reveal className="eyebrow" i={1} waitReady>
            {hero.eyebrow}
          </Reveal>
          <SplitHeading as="h1" text={hero.title} em={hero.titleEm} waitReady />
          <Reveal as="p" className="lead" i={6} waitReady>
            {hero.subtitle}
          </Reveal>
          <Reveal className="ctas" i={7} waitReady>
            <Magnetic onClick={openBooking}>
              {hero.primary}
              <ArrowRight strokeWidth={1.3} />
            </Magnetic>
            <a className="link" href="#procedimentos">
              {hero.secondary}
              <ArrowRight strokeWidth={1.3} />
            </a>
          </Reveal>
          {site.rating.show && (
            <Reveal
              className="rating"
              i={8}
              waitReady
              tabIndex={0}
              data-tip-title="Avaliações de pacientes"
              data-tip={`Nota média de ${ratingText} em ${site.rating.count} avaliações públicas.`}
            >
              <div className="stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <strong>{ratingText}</strong>
              <span>{ratingLabel}</span>
            </Reveal>
          )}
        </div>
        <motion.div className="hero-art" style={{ y: artY }}>
          <Float factor={0.08} className="arch-line" />
          <motion.div className="arch-wrap" style={{ skewY, position: "absolute", inset: 0 }}>
            <Mask className="arch" waitReady>
              <Image
                src={images.hero.src}
                alt={images.hero.alt}
                width={images.hero.w}
                height={images.hero.h}
                priority
                sizes="(max-width: 860px) 74vw, 520px"
              />
            </Mask>
          </motion.div>
          {hero.balloons.map((b, i) => (
            <Float key={b.label} factor={i ? 0.14 : -0.1} className={`balloon-float ${i ? "hb2" : "hb1"}`}>
              <Reveal className="balloon" i={9 + i} waitReady tabIndex={0} data-tip-title={b.tipTitle} data-tip={b.tip} style={{ position: "relative", inset: "auto" }}>
                <span className="dot" />
                {b.label}
              </Reveal>
            </Float>
          ))}
        </motion.div>
      </div>
      <span className="vtext">
        {site.address.city} — {site.address.state}
      </span>
      <a className="scrollcue" href="#sobre" aria-label="Rolar para a próxima seção">
        Role
        <i />
      </a>
    </section>
  );
}
