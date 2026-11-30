"use client";

import { ArrowRight, Instagram, Mail, MapPin, MessageCircle, Phone, Route } from "lucide-react";
import { site } from "@/content/site";
import { links } from "@/lib/links";
import { Mask, Reveal, SplitHeading } from "./ui/Reveal";
import { Magnetic } from "./ui/Magnetic";
import { useUI } from "./ui/Providers";

export function Contact() {
  const { openBooking } = useUI();
  const a = site.address;
  const items = [
    { icon: MapPin, href: links.maps, text: <>{a.street}.<br />{a.district} – {a.city}/{a.state}.</> },
    { icon: Phone, href: links.tel, text: <>Telefone: {site.phone}</> },
    ...(links.whatsapp ? [{ icon: MessageCircle, href: links.whatsapp, text: <>WhatsApp</> }] : []),
    { icon: Instagram, href: links.instagram, text: <>Instagram: {site.instagramHandle}</> },
    { icon: Mail, href: links.mailPlain, text: <>E-mail: {site.email}</> },
  ];

  return (
    <section className="band contact" id="contato">
      <div className="wrap">
        <div>
          <Reveal className="eyebrow">O primeiro passo é seu</Reveal>
          <SplitHeading text="Permita-se viver sua" em="melhor versão." />
          <Reveal as="p" className="lead" i={2}>
            Reserve um momento para cuidar de você. Entre em contato e agende uma avaliação personalizada.
          </Reveal>
          <Reveal className="ctas" i={3}>
            <Magnetic onClick={openBooking}>
              Agendar minha avaliação
              <ArrowRight strokeWidth={1.3} />
            </Magnetic>
          </Reveal>
          <Reveal as="ul" className="info" i={4}>
            {items.map(({ icon: Icon, href, text }, i) => (
              <li key={i}>
                <Icon strokeWidth={1.3} />
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                  {text}
                </a>
              </li>
            ))}
          </Reveal>
        </div>
        <Mask className="map">
          <iframe
            src={links.mapEmbed}
            title={`Mapa: ${a.street}, ${a.city}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="mapbtns">
            <Magnetic href={links.maps} variant="light">
              Abrir no mapa
              <MapPin strokeWidth={1.3} />
            </Magnetic>
            <Magnetic href={links.directions}>
              Como chegar
              <Route strokeWidth={1.3} />
            </Magnetic>
          </div>
        </Mask>
      </div>
    </section>
  );
}
