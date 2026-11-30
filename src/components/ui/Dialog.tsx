"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

/** Native <dialog>: focus trap, Esc e backdrop de graça. Abertura animada via CSS (dialog[open]). */
export function Dialog({
  open,
  onClose,
  children,
  className = "",
  label,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      document.querySelectorAll("dialog[open]").forEach((o) => o !== d && (o as HTMLDialogElement).close());
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const handle = () => onClose();
    d.addEventListener("close", handle);
    return () => d.removeEventListener("close", handle);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="dlg">
        <button className="x" onClick={onClose} aria-label="Fechar">
          <X strokeWidth={1.3} />
        </button>
        {open && children}
      </div>
    </dialog>
  );
}
