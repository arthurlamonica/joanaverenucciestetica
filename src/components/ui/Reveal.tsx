"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { useUI } from "./Providers";
import { vars } from "@/lib/css";

type Opts = { amount?: number; waitReady?: boolean; watchParent?: boolean };

/**
 * Adds "in" once the element enters the viewport.
 * watchParent: clip-path hides an element from IntersectionObserver in Chromium,
 * so masked elements observe their parent instead.
 */
export function useReveal<T extends HTMLElement>({ amount = 0.15, waitReady = false, watchParent = false }: Opts = {}) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  const { ready } = useUI();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = watchParent && el.parentElement ? el.parentElement : el;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: amount, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(target);
    return () => io.disconnect();
  }, [amount, watchParent]);

  return [ref, seen && (!waitReady || ready)] as const;
}

type RevealProps = {
  as?: ElementType;
  i?: number;
  className?: string;
  children?: ReactNode;
  waitReady?: boolean;
  style?: CSSProperties;
  [key: string]: unknown;
};

export function Reveal({ as = "div", i = 0, className = "", children, waitReady, style, ...rest }: RevealProps) {
  const [ref, on] = useReveal<HTMLElement>({ waitReady });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Tag: any = as;
  return (
    <Tag ref={ref} className={`rv ${on ? "in" : ""} ${className}`} style={vars({ "--i": i }, style)} {...rest}>
      {children}
    </Tag>
  );
}

export function Mask({ className = "", children, waitReady }: { className?: string; children: ReactNode; waitReady?: boolean }) {
  const [ref, on] = useReveal<HTMLDivElement>({ watchParent: true, amount: 0.12, waitReady });
  return (
    <div ref={ref} className={`mask ${on ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

/** Word-by-word masked reveal; the italic part uses the "drama" serif. */
export function SplitHeading({
  as: Tag = "h2",
  text,
  em,
  waitReady,
  delay = 0,
  id,
}: {
  as?: "h1" | "h2";
  text: string;
  em?: string;
  waitReady?: boolean;
  delay?: number;
  id?: string;
}) {
  const [ref, on] = useReveal<HTMLHeadingElement>({ waitReady });
  let n = 0;
  const words = (s: string) =>
    s.split(/\s+/).filter(Boolean).map((w, k) => (
      <span key={k}>
        <span className="w">
          <span style={vars({ "--i": n++, "--d": `${delay}ms` })}>{w}</span>
        </span>{" "}
      </span>
    ));
  return (
    <Tag ref={ref} id={id} className={`words ${on ? "in" : ""}`}>
      {words(text)}
      {em && <em>{words(em)}</em>}
    </Tag>
  );
}
