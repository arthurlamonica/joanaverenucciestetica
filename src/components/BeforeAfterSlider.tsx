"use client";

import Image from "next/image";
import { useMotionValueEvent, useReducedMotion, useSpring } from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { vars } from "@/lib/css";

export type BAHandle = { nudge: () => void };

type Props = {
  before: string;
  after: string;
  axis: "x" | "y";
  w: number;
  h: number;
  label: string;
  /** content drawn over the photos (e.g. the privacy veil) */
  overlay?: ReactNode;
  locked?: boolean;
};

/**
 * Before/after comparison. axis "x" = side-by-side photos (horizontal handle),
 * axis "y" = stacked photos (vertical handle). The handle follows the pointer with a spring.
 */
export const BeforeAfterSlider = forwardRef<BAHandle, Props>(function BeforeAfterSlider(
  { before, after, axis, w, h, label, overlay, locked = false },
  handle,
) {
  const host = useRef<HTMLDivElement>(null);
  const ba = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [now, setNow] = useState(50);
  const reduce = useReducedMotion();
  const pos = useSpring(50, { stiffness: 260, damping: 24, mass: 0.6 });
  const dragging = useRef(false);

  useMotionValueEvent(pos, "change", (v) => {
    ba.current?.style.setProperty("--p", `${v}%`);
    setNow(Math.round(v));
  });

  const go = useCallback(
    (v: number) => {
      const c = Math.min(100, Math.max(0, v));
      if (reduce) pos.jump(c);
      else pos.set(c);
    },
    [pos, reduce],
  );

  useImperativeHandle(handle, () => ({
    nudge: () => {
      if (reduce) return;
      const seq = [28, 72, 50];
      seq.forEach((v, i) => setTimeout(() => go(v), 250 + i * 650));
    },
  }), [go, reduce]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const fit = () => {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const r = w / h;
      let fw = W;
      let fh = W / r;
      if (fh > H) {
        fh = H;
        fw = H * r;
      }
      setSize({ w: fw, h: fh });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h]);

  const fromEvent = (e: PointerEvent) => {
    const r = ba.current!.getBoundingClientRect();
    return axis === "y" ? ((e.clientY - r.top) / r.height) * 100 : ((e.clientX - r.left) / r.width) * 100;
  };

  return (
    <div className="stage" ref={host}>
      <div
        ref={ba}
        className={`ba ${axis === "y" ? "y" : ""} ${locked ? "" : "unveiled"}`}
        style={vars({ "--p": "50%" }, { width: size.w, height: size.h })}
        tabIndex={0}
        role="slider"
        aria-label={`Comparação antes e depois — ${label}`}
        aria-orientation={axis === "y" ? "vertical" : "horizontal"}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={now}
        data-cursor="Arraste"
        onPointerDown={(e) => {
          if (locked || (e.target as HTMLElement).closest("[data-unveil]")) return;
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          go(fromEvent(e));
        }}
        onPointerMove={(e) => dragging.current && go(fromEvent(e))}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 10 : 4;
          if (e.key === "ArrowLeft" || e.key === "ArrowUp") { go(pos.get() - step); e.preventDefault(); }
          if (e.key === "ArrowRight" || e.key === "ArrowDown") { go(pos.get() + step); e.preventDefault(); }
          if (e.key === "Home") go(0);
          if (e.key === "End") go(100);
        }}
      >
        <Image src={after} alt={`${label}: depois`} fill sizes="(max-width: 860px) 92vw, 720px" draggable={false} />
        <Image className="before" src={before} alt={`${label}: antes`} fill sizes="(max-width: 860px) 92vw, 720px" draggable={false} />
        <span className="tag t1">Antes</span>
        <span className="tag t2">Depois</span>
        <div className="bar">
          <span className="knob">
            <ChevronsLeftRight strokeWidth={1.3} />
          </span>
        </div>
        {overlay}
      </div>
    </div>
  );
});

