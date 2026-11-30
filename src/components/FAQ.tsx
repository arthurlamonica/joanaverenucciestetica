import { faq } from "@/content/site";
import { Reveal, SplitHeading } from "./ui/Reveal";

export function FAQ() {
  return (
    <section className="band faq" id="faq">
      <div className="wrap">
        <div>
          <Reveal className="eyebrow">Perguntas frequentes</Reveal>
          <SplitHeading text="Antes de agendar," em="tire suas dúvidas." />
        </div>
        <Reveal className="acc" i={2}>
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <span className="pm" aria-hidden="true" />
              </summary>
              <div className="ans">
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
