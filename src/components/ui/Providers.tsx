"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { BookingDialog } from "./BookingDialog";

type UI = {
  ready: boolean;
  setReady: (v: boolean) => void;
  openBooking: () => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
};

const Ctx = createContext<UI | null>(null);

export function useUI() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useUI must be used inside <Providers>");
  return c;
}

export function Providers({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [booking, setBooking] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const openBooking = useCallback(() => {
    setMenuOpen(false);
    setBooking(true);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
  }, [menuOpen]);

  return (
    <Ctx.Provider value={{ ready, setReady, openBooking, menuOpen, setMenuOpen }}>
      {children}
      <BookingDialog open={booking} onClose={() => setBooking(false)} />
    </Ctx.Provider>
  );
}
