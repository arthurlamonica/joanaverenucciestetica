"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { procedures } from "@/content/site";
import { Reveal, SplitHeading } from "./ui/Reveal";
import { Dialog } from "./ui/Dialog";
import { Magnetic } from "./ui/Magnetic";
import { useUI } from "./ui/Providers";
import { vars } from "@/lib/css";

const paths = [
  { d: "M196 58c-30-30-96-28-122 16-22 38-6 82-16 128-8 40-34 64-26 112 4 24 14 44 10 70", g: false },
  { d: "M178 52c-34-6-70 14-80 52-8 30 4 60-2 92-6 30-22 52-18 86", g: true },
  { d: "M196 58c16 14 26 36 28 62 1 14 3 26 1 38 8 20 24 38 33 54C261 221 254 226 243 227C239 231 240 238 243 241C250 245 250 250 244 253L238 256C247 260 248 268 241 272C235 276 233 281 236 287C243 298 242 312 232 320C220 328 205 330 192 332C194 350 198 372 202 400", g: false },
  { d: "M232 320C210 318 182 302 166 278", g: true },
  { d: "M162 232c-9 5-9 24 1 30", g: false },
  { d: "M205 161c6-5 14-5 20-1M206 170c5 2 11 2 16 0", g: false },
  { d: "M198 140c8-6 18-7 27-4", g: true },
];

function FaceLine({ i, progress }: { i: number; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const reduce = useReducedMotion();
  const len = useTransform(progress, [0.05 + i * 0.04, 0.6 + i * 0.04], [reduce ? 1 : 0, 1]);
  return <motion.path className={`p ${paths[i].g ? "g" : ""}`} d={paths[i].d} style={{ pathLength: len }} />;
}

export function Procedures() {
  const { openBooking } = useUI();
  const [hover, setHover] = useState(-1);
  const [open, setOpen] = useState<number | null>(null);
  const faceRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: faceRef, offset: ["start end", "center center"] });

  return (
    <section className="band proc" id="procedimentos">
      <div className="wrap">
        <div className="proc-head">
          <div>
            <Reveal className="eyebrow">Cuidados personalizados</Reveal>
            <SplitHeading text="Tratamentos que valorizam a sua" em="beleza." />
          </div>
          <Reveal as="p" className="lead" i={2}>
            Cada pessoa possui características únicas. Conheça as possibilidades de cuidados estéticos e descubra, por meio de uma
            avaliação individualizada, quais são as mais adequadas para você.
          </Reveal>
        </div>

        <div className="proc-grid">
          <div className="face" ref={faceRef}>
            <div className="halo" />
            <svg className="lineart" viewBox="0 0 300 400" aria-hidden="true">
              {paths.map((_, i) => (
                <FaceLine key={i} i={i} progress={scrollYProgress} />
              ))}
            </svg>
            {procedures.map((p, i) => (
              <button
                key={p.title}
                className={`hs ${hover === i ? "on" : ""}`}
                style={vars({ "--dl": `${i * 0.45}s` }, { left: `${p.x}%`, top: `${p.y}%` })}
                aria-label={p.title}
                data-tip-title={p.title}
                data-tip={p.text}
                onPointerEnter={() => setHover(i)}
                onClick={() => setOpen(i)}
              />
            ))}
          </div>

          <ul className="plist" onPointerLeave={() => setHover(-1)}>
            {procedures.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                i={i}
                className={`pi ${hover === i ? "on" : ""}`}
                tabIndex={0}
                data-cursor="Saiba mais"
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onClick={() => setOpen(i)}
                onKeyDown={(e: KeyboardEvent) => e.key === "Enter" && setOpen(i)}
              >
                <span className="n">0{i + 1}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
                <span className="link">
                  Saiba mais
                  <ArrowRight strokeWidth={1.3} />
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal as="p" className="disclaim">
          As categorias acima são possibilidades de cuidado. A indicação de qualquer procedimento depende de avaliação profissional
          individualizada.
        </Reveal>
      </div>

      <Dialog open={open !== null} onClose={() => setOpen(null)} label="Detalhes do procedimento">
        {open !== null && (
          <>
            <div className="eyebrow">Cuidados personalizados</div>
            <h3>{procedures[open].title}</h3>
            <p className="lead">{procedures[open].text}</p>
            <ul className="chk">
              <li>A indicação é definida somente após avaliação individualizada.</li>
              <li>O plano considera suas características, histórico e objetivos.</li>
              <li>Todas as etapas incluem orientações profissionais.</li>
            </ul>
            <Magnetic onClick={() => { setOpen(null); openBooking(); }}>
              Solicitar uma avaliação
              <ArrowRight strokeWidth={1.3} />
            </Magnetic>
          </>
        )}
      </Dialog>
    </section>
  );
}
