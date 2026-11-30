"use client";

import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useUI } from "./Providers";
import { Signature } from "./Signature";
import { marqueeWords } from "@/content/site";

/* ---------- film grain (SVG feTurbulence, 5% opacity) ---------- */
export function Grain() {
  return <div className="grain" aria-hidden="true" />;
}

/* ---------- preloader: the fine-line profile draws itself ---------- */
export function Preloader() {
  const { setReady } = useUI();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (reduce) {
      setShow(false);
      setReady(true);
      return;
    }
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setTimeout(() => {
        setShow(false);
        setReady(true);
      }, 1100);
    };
    document.fonts?.ready.then(finish);
    const t = setTimeout(finish, 2500);
    return () => clearTimeout(t);
  }, [reduce, setReady]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="loader"
          aria-hidden="true"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="in">
            <svg viewBox="0 0 80 100">
              <path
                pathLength={1}
                d="M48 6c-14-4-30 6-30 24 0 10 4 16 2 26-2 12-10 22-6 36M48 6c8 4 12 12 12 22 0 4 1 7 4 11 2 3 0 5-3 5 1 3 0 4-2 5 2 2 1 4-2 5 2 3 0 7-5 8-4 1-8 1-10 4l-2 14"
              />
            </svg>
            <Signature />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- custom cursor: spring ring + contextual label ---------- */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 320, damping: 30, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 320, damping: 30, mass: 0.6 });
  const [state, setState] = useState<"" | "hov" | "lab">("");
  const [label, setLabel] = useState("");
  const [live, setLive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!matchMedia("(pointer:fine) and (hover:hover)").matches) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setLive(true);
    };
    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor],a,button,summary,[role=slider]");
      if (!el) return setState("");
      if (el.dataset.cursor) {
        setLabel(el.dataset.cursor);
        setState("lab");
      } else setState("hov");
    };
    const leave = () => setLive(false);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <div className={`cur ${state} ${live ? "live" : ""}`} aria-hidden="true">
      <motion.div className="ring" style={{ x: rx, y: ry }}>
        <span>{label}</span>
      </motion.div>
      <motion.div className="dot" style={{ x, y }} />
    </div>
  );
}

/* ---------- tooltip balloons for any [data-tip-title] ---------- */
export function Tooltip() {
  const [tip, setTip] = useState<{ t: string; d: string; x: number; y: number } | null>(null);

  useEffect(() => {
    const show = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      setTip({
        t: el.dataset.tipTitle ?? "",
        d: el.dataset.tip ?? "",
        x: Math.min(Math.max(r.left + r.width / 2, 140), innerWidth - 140),
        y: r.top,
      });
    };
    const over = (e: Event) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tip-title]");
      if (el) show(el);
    };
    const out = (e: Event) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tip-title]");
      if (el) setTip(null);
    };
    const hide = () => setTip(null);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.addEventListener("focusin", over);
    document.addEventListener("focusout", out);
    addEventListener("scroll", hide, { passive: true });
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.removeEventListener("focusin", over);
      document.removeEventListener("focusout", out);
      removeEventListener("scroll", hide);
    };
  }, []);

  return (
    <div className={`tip ${tip ? "on" : ""}`} role="tooltip" style={{ left: tip?.x ?? 0, top: tip?.y ?? 0 }}>
      {tip && (
        <>
          <b>{tip.t}</b>
          {tip.d}
        </>
      )}
    </div>
  );
}

/* ---------- scroll velocity, shared by physics effects ---------- */
export function useScrollPhysics() {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  return { scrollY, velocity: smooth };
}

/* ---------- marquee whose speed and direction follow scroll velocity ---------- */
export function Marquee() {
  const reduce = useReducedMotion();
  const { velocity } = useScrollPhysics();
  const skew = useTransform(velocity, [-3000, 3000], [8, -8], { clamp: true });
  const x = useMotionValue(0);
  const dir = useRef(1);
  const track = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, delta) => {
    if (reduce || !track.current) return;
    const v = velocity.get();
    if (Math.abs(v) > 30) dir.current = v > 0 ? 1 : -1;
    const speed = 0.45 + Math.min(Math.abs(v) / 120, 22);
    let next = x.get() - speed * dir.current * (delta / 16.7);
    const half = track.current.scrollWidth / 2;
    if (half) {
      if (next <= -half) next += half;
      if (next > 0) next -= half;
    }
    x.set(next);
  });

  const words = [...marqueeWords, ...marqueeWords];
  return (
    <div className="marq" aria-hidden="true">
      <motion.div ref={track} className="marq-track" style={{ x, skewX: skew }}>
        {words.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------- floating ornament: spring toward a scroll-driven offset ---------- */
export function Float({ factor, className = "", children }: { factor: number; className?: string; children?: ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollY, velocity } = useScrollPhysics();
  const target = useTransform(() => (reduce ? 0 : scrollY.get() * factor - velocity.get() * factor * 0.012));
  const y = useSpring(target, { stiffness: 90, damping: 14, mass: 0.8 });
  return (
    <motion.div className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
