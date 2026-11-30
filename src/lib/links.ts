import { site } from "@/content/site";

const a = site.address;
const query = encodeURIComponent(`${a.street}, ${a.district}, ${a.city} - ${a.state}`);

export const addressLine = `${a.street} – ${a.district}, ${a.city}/${a.state}`;

export const links = {
  instagram: site.instagram,
  tel: `tel:${site.phoneIntl}`,
  mail: `mailto:${site.email}?subject=${encodeURIComponent("Agendamento de avaliação")}&body=${encodeURIComponent(site.whatsappMessage)}`,
  mailPlain: `mailto:${site.email}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${query}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${query}`,
  mapEmbed: `https://maps.google.com/maps?q=${query}&z=16&output=embed`,
  whatsapp: site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(site.whatsappMessage)}`
    : "",
};

export const ratingText = site.rating.value.toFixed(1).replace(".", ",");
export const ratingLabel = `${ratingText} de avaliação | ${site.rating.count} avaliações`;
