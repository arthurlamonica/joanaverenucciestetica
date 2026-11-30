# Joana Verenuci — Estética Avançada

Site institucional em **Next.js 15 + React 19 + TypeScript + Tailwind CSS + Framer Motion + Lucide**, pronto para a Vercel.

## Rodar localmente

```bash
npm install
cp .env.example .env.local   # ajuste as variáveis
npm run dev                  # http://localhost:3000
npm run build                # confere a build de produção
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Dados comerciais, textos, procedimentos, casos, FAQ, depoimentos | `src/content/site.ts` |
| Links (WhatsApp, mapa, e-mail) | `src/lib/links.ts` (gerados a partir do conteúdo) |
| Cores e fontes | `tailwind.config.ts` e o topo de `src/app/globals.css` |
| Fotos | `public/images/` |

## Variáveis de ambiente (Vercel → Settings → Environment Variables)

| Variável | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domínio definitivo (SEO, sitemap, Open Graph) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número comercial confirmado, só dígitos com DDI. Vazio = WhatsApp oculto e o telefone fixo é usado |
| `NEXT_PUBLIC_DEMO_MODE` | `true` = noindex + robots bloqueado. Troque para `false` só após aprovação |
| `DEMO_PASSWORD` | Se definida, o site pede usuário `joana` + essa senha (apresentação privada) |

## Antes de publicar oficialmente (checklist)

- [ ] Profissional aprova o texto em primeira pessoa da seção "Sobre".
- [ ] Profissional confirma quais procedimentos oferece (`procedures`) e o que foi feito em cada caso (`cases`).
- [ ] Autorização de imagem de cada paciente da galeria e conformidade com o conselho profissional.
- [ ] Nota e número de avaliações (`rating`) conferidos e atuais.
- [ ] Registro no conselho preenchido em `site.council`.
- [ ] `NEXT_PUBLIC_WHATSAPP_NUMBER` preenchido com o número comercial.
- [ ] `NEXT_PUBLIC_DEMO_MODE=false` e `DEMO_PASSWORD` removida.

## Sobre as imagens

- Fotos da Joana: ampliadas (2× e 4×) com redução de ruído de compressão e nitidez suave. A foto de "Sobre" veio com 150×150 px; para nitidez máxima, peça o arquivo original.
- Fotos de resultados: **apenas** separadas na linha de divisão original e reamostradas (Lanczos). Sem retoque, filtro, IA ou qualquer alteração de conteúdo.

## Interações

Física de scroll (marquee que acelera e inverte com a rolagem, ornamentos com mola e inércia, skew sutil por velocidade, parallax), cursor com mola e rótulos, botões magnéticos, balões de informação no hover/foco, perfil em traço fino que se desenha ao rolar com pontos interativos, comparador antes/depois com mola (arrastar, teclado, toque, ampliar), linha da jornada guiada pelo scroll. Tudo respeita `prefers-reduced-motion`.
