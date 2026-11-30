import Link from "next/link";
import { nav, site } from "@/content/site";
import { links } from "@/lib/links";
import { Signature } from "./ui/Signature";
import { Year } from "./ui/Year";

export function Footer() {
  const a = site.address;
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="top">
          <div>
            <a href="/#inicio">
              <Signature />
            </a>
            <p style={{ marginTop: 22, maxWidth: "30ch" }}>Atendimento personalizado em estética avançada, em {a.city}.</p>
          </div>
          <div>
            <h4>Navegação</h4>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={`/${n.href}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contato</h4>
            <ul>
              <li><a href={links.tel}>{site.phone}</a></li>
              <li><a href={links.mailPlain}>{site.email}</a></li>
              <li><a href={links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
          <div>
            <h4>Endereço</h4>
            <p>
              {a.street}
              <br />
              {a.district}
              <br />
              {a.city}/{a.state}
            </p>
            <p style={{ fontSize: 12.5 }}>
              Responsável técnica: {site.professional} — {site.profession.toLowerCase()}.
              {site.council ? <> Registro profissional: {site.council}.</> : <> Registro profissional a ser informado.</>}
            </p>
          </div>
        </div>
        <div className="bot">
          <span>
            © <Year /> {site.name} · CNPJ {site.cnpj}
          </span>
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
        </div>
        <div className="huge" aria-hidden="true">
          Joana Verenuci
        </div>
      </div>
    </footer>
  );
}
