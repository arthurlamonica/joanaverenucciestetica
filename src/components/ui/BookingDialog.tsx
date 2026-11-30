"use client";

import { ArrowUpRight, Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { Dialog } from "./Dialog";
import { site } from "@/content/site";
import { links } from "@/lib/links";

export function BookingDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const channels = [
    ...(links.whatsapp
      ? [{ icon: MessageCircle, title: "WhatsApp", sub: "Mensagem pronta para agendamento", href: links.whatsapp }]
      : []),
    { icon: Phone, title: "Telefone", sub: site.phone, href: links.tel },
    { icon: Instagram, title: "Instagram", sub: "Envie uma mensagem direta", href: links.instagram },
    { icon: Mail, title: "E-mail", sub: site.email, href: links.mail },
  ];

  return (
    <Dialog open={open} onClose={onClose} label="Agendar avaliação">
      <div className="eyebrow">Agendar avaliação</div>
      <h3>
        Vamos conversar sobre <em>você.</em>
      </h3>
      <p>Escolha o canal de sua preferência para consultar horários e solicitar uma avaliação personalizada.</p>
      <div className="channels">
        {channels.map(({ icon: Icon, title, sub, href }) => (
          <a key={title} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
            <span className="ic">
              <Icon strokeWidth={1.3} />
            </span>
            <span>
              <b>{title}</b>
              <small>{sub}</small>
            </span>
            <ArrowUpRight className="ar" strokeWidth={1.3} />
          </a>
        ))}
      </div>
    </Dialog>
  );
}
