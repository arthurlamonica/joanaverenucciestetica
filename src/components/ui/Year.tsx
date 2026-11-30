"use client";
import { useEffect, useState } from "react";

/** Copyright year computed in the visitor's browser, so it never goes stale between deploys. */
export function Year() {
  const [y, setY] = useState(() => new Date().getFullYear());
  useEffect(() => setY(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{y}</span>;
}
