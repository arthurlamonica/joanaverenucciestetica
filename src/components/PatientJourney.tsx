"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { journey } from "@/content/site";
import { Reveal, SplitHeading } from "./ui/Reveal";
import { vars } from "@/lib/css";

/** Line connecting the steps is scrubbed by scroll (horizontal on desktop, vertical on mobile via CSS). */
export function PatientJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const [prog, setProg] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", setProg);

  return (
    <section className="band journey" id="jornada">
      <div className="wrap">
        <Reveal className="eyebrow">Experiência do paciente</Reveal>
        <SplitHeading text="Seu cuidado começa com uma" em="conversa." />
        <div className="steps" ref={ref}>
          <div className="track">
            <i style={vars({ "--prog": prog })} />
          </div>
          {journey.map((s, i) => (
            <Reveal key={s.title} i={i + 1} className={`step ${prog >= (i / (journey.length - 1)) * 0.98 ? "on" : ""}`}>
              <div className="num">0{i + 1}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
