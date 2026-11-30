"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { Signature } from "./ui/Signature";
import { Magnetic } from "./ui/Magnetic";
import { useUI } from "./ui/Providers";
import { vars } from "@/lib/css";

export function Header() {
  const { openBooking, menuOpen, setMenuOpen } = useUI();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("inicio");

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 30));

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    addEventListener("keydown", esc);
    return () => {
      io.disconnect();
      removeEventListener("keydown", esc);
    };
  }, [setMenuOpen]);

  return (
    <>
      <header className={`hdr ${solid || menuOpen ? "solid" : ""}`}>
        <div className="wrap">
          <a href="#inicio" aria-label={`${site.name} — início`} onClick={() => setMenuOpen(false)}>
            <Signature />
          </a>
          <nav className="nav" aria-label="Principal">
            {nav.map((n) => (
              <a key={n.href} className={`nl ${active === n.href.slice(1) ? "on" : ""}`} href={n.href}>
                {n.label}
              </a>
            ))}
            <Magnetic onClick={openBooking}>Agendar avaliação</Magnetic>
            <button
              className="burger"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls="mmenu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <i />
              <i />
            </button>
          </nav>
        </div>
      </header>
      <div className="mmenu" id="mmenu" aria-hidden={!menuOpen}>
        {nav.map((n, i) => (
          <a
            key={n.href}
            className="ml"
            style={vars({ "--i": i })}
            href={n.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            <i>0{i + 1}</i>
            {n.label}
          </a>
        ))}
        <div className="mfoot">
          {site.address.street}
          <br />
          {site.address.city} – {site.address.state}
          <br />
          {site.phone}
        </div>
      </div>
    </>
  );
}
