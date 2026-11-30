"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { type ReactNode, type PointerEvent } from "react";

type Base = { children: ReactNode; className?: string; variant?: "dark" | "ghost" | "light"; ariaLabel?: string; cursor?: string };
type AsButton = Base & { onClick: () => void; href?: undefined };
type AsLink = Base & { href: string; external?: boolean; onClick?: undefined };

/** Button with a "magnetic" spring pull and a sliding fill layer. */
export function Magnetic(props: AsButton | AsLink) {
  const { children, className = "", variant = "dark", ariaLabel, cursor } = props;
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });

  const move = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.28);
    y.set((e.clientY - r.top - r.height / 2) * 0.4);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  const cls = `btn ${variant === "ghost" ? "ghost" : variant === "light" ? "light" : ""} ${className}`;
  const inner = (
    <>
      <span className="fill" />
      {children}
    </>
  );

  if ("href" in props && props.href) {
    const ext = props.external ?? props.href.startsWith("http");
    return (
      <motion.a
        href={props.href}
        target={ext ? "_blank" : undefined}
        rel={ext ? "noopener noreferrer" : undefined}
        className={cls}
        style={{ x, y }}
        onPointerMove={move}
        onPointerLeave={leave}
        whileTap={{ scale: 0.97 }}
        aria-label={ariaLabel}
        data-cursor={cursor}
      >
        {inner}
      </motion.a>
    );
  }
  return (
    <motion.button
      type="button"
      onClick={(props as AsButton).onClick}
      className={cls}
      style={{ x, y }}
      onPointerMove={move}
      onPointerLeave={leave}
      whileTap={{ scale: 0.97 }}
      aria-label={ariaLabel}
      data-cursor={cursor}
    >
      {inner}
    </motion.button>
  );
}
