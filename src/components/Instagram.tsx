"use client";

import Image from "next/image";
import { ArrowUpRight, Instagram as IgIcon } from "lucide-react";
import { images, site } from "@/content/site";
import { Mask, Reveal, SplitHeading } from "./ui/Reveal";
import { Magnetic } from "./ui/Magnetic";
import { Signature } from "./ui/Signature";

/** Gallery uses only photos supplied and authorised by the professional. No follower counts are simulated. */
export function Instagram() {
  const ext = { href: site.instagram, target: "_blank", rel: "noopener noreferrer", "data-cursor": "Ver" } as const;
  return (
    <section className="band ig" id="instagram">
      <div className="wrap">
        <div>
          <Reveal className="eyebrow">{site.instagramHandle}</Reveal>
          <SplitHeading text="Beleza e cuidado," em="todos os dias." />
          <Reveal as="p" className="lead" i={2}>
            Acompanhe conteúdos sobre estética, cuidados, autoestima e conheça mais sobre o meu trabalho.
          </Reveal>
          <Reveal i={3}>
            <Magnetic href={site.instagram}>
              Acompanhe no Instagram
              <ArrowUpRight strokeWidth={1.3} />
            </Magnetic>
          </Reveal>
        </div>
        <div className="ig-grid">
          <Mask className="t1 ig-cell">
            <a className="ig-tile" {...ext} aria-label="Instagram de Joana Verenuci">
              <Image src={images.hero.src} alt={images.hero.alt} fill sizes="(max-width: 860px) 50vw, 360px" style={{ objectPosition: "62% 30%" }} />
              <span className="ov"><IgIcon strokeWidth={1.2} /></span>
            </a>
          </Mask>
          <Reveal as="a" i={2} className="ig-tile t2 sigtile" {...ext} aria-label="Instagram de Joana Verenuci">
            <Signature />
          </Reveal>
          <Mask className="t3 ig-cell">
            <a className="ig-tile" {...ext} aria-label="Instagram de Joana Verenuci">
              <Image src={images.about.src} alt={images.about.alt} fill sizes="(max-width: 860px) 34vw, 240px" style={{ objectPosition: "50% 12%" }} />
              <span className="ov"><IgIcon strokeWidth={1.2} /></span>
            </a>
          </Mask>
          <Reveal as="a" i={4} className="ig-tile t4 qtile" {...ext} aria-label="Instagram de Joana Verenuci">
            Autoestima &amp; cuidado
          </Reveal>
        </div>
      </div>
    </section>
  );
}
