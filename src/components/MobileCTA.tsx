"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useUI } from "./ui/Providers";

/** Fixed booking bar on mobile: appears after the hero, hides when the contact section is on screen. */
export function MobileCTA() {
  const { openBooking } = useUI();
  const { scrollY } = useScroll();
  const [on, setOn] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const contact = document.getElementById("contato");
    const ct = contact ? contact.getBoundingClientRect().top : Infinity;
    setOn(y > innerHeight * 0.8 && ct > innerHeight * 0.6);
  });

  return (
    <div className={`mcta ${on ? "on" : ""}`} aria-hidden={!on}>
      <button className="btn" onClick={openBooking} tabIndex={on ? 0 : -1}>
        <span className="fill" />
        Agendar avaliação
        <ArrowRight strokeWidth={1.3} />
      </button>
    </div>
  );
}
