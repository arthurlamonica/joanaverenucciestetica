"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cases } from "@/content/site";
import { BeforeAfterSlider, type BAHandle } from "./BeforeAfterSlider";
import { Reveal, SplitHeading } from "./ui/Reveal";
import { Dialog } from "./ui/Dialog";
import { Magnetic } from "./ui/Magnetic";

const img = (id: number, t: "antes" | "depois") => `/images/caso-0${id}-${t}.webp`;

export function ResultsGallery() {
  const [cur, setCur] = useState(0);
  const [veiled, setVeiled] = useState(true);
  const [zoom, setZoom] = useState(false);
  const slider = useRef<BAHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const c = cases[cur];

  useEffect(() => {
    try {
      if (sessionStorage.getItem("jv-unveil") === "1") setVeiled(false);
    } catch {}
  }, []);

  // first time the stage is seen: a small "nudge" shows that the image can be dragged
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !veiled) {
        slider.current?.nudge();
        io.disconnect();
      }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [veiled]);

  const show = (i: number) => {
    setCur((i + cases.length) % cases.length);
    setTimeout(() => slider.current?.nudge(), 450);
  };

  const unveil = () => {
    setVeiled(false);
    try {
      sessionStorage.setItem("jv-unveil", "1");
    } catch {}
    setTimeout(() => slider.current?.nudge(), 300);
  };

  return (
    <section className="band res" id="resultados">
      <div className="wrap">
        <Reveal className="eyebrow">Individualidade em cada detalhe</Reveal>
        <SplitHeading text="Resultados que respeitam a sua" em="essência." />
        <div className="res-grid">
          <div>
            <Reveal as="p" className="lead" i={2}>
              Cada rosto possui uma história, características únicas e necessidades específicas. Conheça registros de atendimentos
              realizados pela profissional.
            </Reveal>
            <Reveal as="ul" className="cases" i={3} role="tablist" aria-label="Casos">
              {cases.map((cs, i) => (
                <li key={cs.id}>
                  <button role="tab" aria-selected={i === cur} onClick={() => show(i)}>
                    <span className="n">Caso 0{cs.id}</span>
                    <span className="t">{cs.title}</span>
                    <ArrowRight strokeWidth={1.3} />
                  </button>
                </li>
              ))}
            </Reveal>
          </div>
          <Reveal i={3}>
            <div ref={stage}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <BeforeAfterSlider
                    ref={slider}
                    before={img(c.id, "antes")}
                    after={img(c.id, "depois")}
                    axis={c.axis}
                    w={c.w}
                    h={c.h}
                    label={`Caso 0${c.id}, ${c.title}`}
                    locked={veiled}
                    overlay={
                      veiled ? (
                        <div className="veil">
                          <p>Registros reais de atendimentos.</p>
                          <small>Imagens de pacientes exibidas com autorização, em apresentação privada.</small>
                          <span data-unveil>
                            <Magnetic variant="light" onClick={unveil}>
                              Visualizar registros
                            </Magnetic>
                          </span>
                        </div>
                      ) : null
                    }
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div
              className="stage-ui"
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current == null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
                touchX.current = null;
              }}
            >
              <span className="cnt" aria-live="polite">
                <b>0{c.id}</b> / 0{cases.length} — {c.title}
              </span>
              <span>
                <button className="icb" aria-label="Caso anterior" onClick={() => show(cur - 1)}>
                  <ChevronLeft strokeWidth={1.3} />
                </button>{" "}
                <button className="icb" aria-label="Próximo caso" onClick={() => show(cur + 1)}>
                  <ChevronRight strokeWidth={1.3} />
                </button>{" "}
                <button className="icb" aria-label="Ampliar comparação" onClick={() => setZoom(true)} disabled={veiled}>
                  <Maximize2 strokeWidth={1.3} />
                </button>
              </span>
            </div>
          </Reveal>
        </div>
        <p className="disclaim">
          <em>Resultados individuais podem variar. A indicação de qualquer procedimento depende de avaliação profissional.</em>
        </p>
      </div>

      <Dialog open={zoom} onClose={() => setZoom(false)} className="lb" label="Comparação ampliada">
        <BeforeAfterSlider
          before={img(c.id, "antes")}
          after={img(c.id, "depois")}
          axis={c.axis}
          w={c.w}
          h={c.h}
          label={`Caso 0${c.id}, ${c.title}`}
        />
      </Dialog>
    </section>
  );
}
