"use client";

import { animate, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { site, testimonials } from "@/content/site";
import { ratingLabel, ratingText } from "@/lib/links";
import { Reveal, SplitHeading, useReveal } from "./ui/Reveal";
import { vars } from "@/lib/css";

export function Reviews() {
  const reduce = useReducedMotion();
  const [ref, on] = useReveal<HTMLDivElement>({ amount: 0.5 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!on) return;
    const c = animate(0, site.rating.value, {
      duration: reduce ? 0 : 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setN,
    });
    return () => c.stop();
  }, [on, reduce]);

  if (!site.rating.show && testimonials.length === 0) return null;

  return (
    <section className="band rev" id="avaliacoes">
      <div className="wrap">
        <Reveal className="eyebrow">Confiança construída com cuidado</Reveal>
        <SplitHeading text="A confiança de quem escolhe" em="cuidar de si." />
        {site.rating.show && (
          <div className={`score rv ${on ? "in" : ""}`} ref={ref} style={vars({ "--i": 2 })}>
            <div className="big" aria-label={`Nota ${ratingText}`}>
              {n.toFixed(1).replace(".", ",")}
            </div>
            <div className="meta">
              <div className="stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} fill="currentColor" strokeWidth={0} style={vars({ "--i": i })} />
                ))}
              </div>
              <span>{ratingLabel}</span>
            </div>
          </div>
        )}
        {testimonials.length > 0 && (
          <div className="quotes">
            {testimonials.map((t) => (
              <figure key={t.name} style={{ margin: 0, padding: 28, borderTop: "1px solid var(--gold)" }}>
                <blockquote style={{ margin: "0 0 14px", font: "300 italic 22px/1.4 var(--serif)" }}>{t.text}</blockquote>
                <figcaption className="note">{t.name}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
