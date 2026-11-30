import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { Signature } from "@/components/ui/Signature";

export const metadata: Metadata = {
  title: `Política de Privacidade | ${site.name}`,
  description: `Como o site de ${site.name} trata informações de visitantes.`,
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function Privacy() {
  return (
    <>
      <header className="hdr solid">
        <div className="wrap">
          <Link href="/" aria-label="Voltar ao início"><Signature /></Link>
          <Link className="link" href="/">Voltar ao site</Link>
        </div>
      </header>
      <main className="policy-page">
        <div className="eyebrow">Transparência</div>
        <h1>Política de Privacidade</h1>
        <p className="lead">
          Este site é institucional e informativo. Ele não possui formulários, não solicita cadastro e não coleta dados pessoais dos
          visitantes.
        </p>
        <h2>Contato e agendamento</h2>
        <p>
          Ao escolher falar por telefone, WhatsApp, e-mail ou Instagram, você é direcionado a esses serviços. As informações que você
          compartilhar serão usadas apenas para responder ao seu contato e organizar o seu atendimento, conforme a Lei Geral de
          Proteção de Dados (Lei 13.709/2018).
        </p>
        <h2>Serviços de terceiros</h2>
        <p>
          O mapa da página é fornecido pelo Google Maps, e os links para Instagram, WhatsApp e Google Maps abrem serviços externos, que
          possuem políticas de privacidade próprias e podem utilizar cookies.
        </p>
        <h2>Armazenamento local</h2>
        <p>
          O site guarda no seu navegador, apenas durante a visita (sessionStorage), se você optou por visualizar os registros de
          resultados. Nenhum cookie de rastreamento ou publicidade é utilizado por este site.
        </p>
        <h2>Imagens de pacientes</h2>
        <p>
          Os registros de resultados são exibidos somente com autorização das pacientes. Para solicitar a remoção de uma imagem ou
          exercer seus direitos como titular de dados, entre em contato pelo e-mail{" "}
          <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>{site.email}</a>.
        </p>
        <h2>Responsável</h2>
        <p>
          {site.name} — CNPJ {site.cnpj}
          <br />
          {site.address.street}, {site.address.district}, {site.address.city}/{site.address.state}
        </p>
      </main>
    </>
  );
}
