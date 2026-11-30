/**
 * Conteúdo central e editável do site.
 * Todos os dados comerciais, textos, imagens e links ficam aqui.
 * Itens marcados com "VALIDAR" devem ser confirmados pela cliente antes da publicação oficial.
 */

export const site = {
  name: "Joana Verenuci Estética Avançada",
  shortName: "Joana Verenuci",
  professional: "Joana Teixeira de Almeida Verenuci",
  profession: "Enfermeira",
  segment: "Estética avançada",

  phone: "(11) 5628-8320",
  phoneIntl: "+551156288320",
  /** Preenchido via NEXT_PUBLIC_WHATSAPP_NUMBER. Não presumir que o telefone fixo tem WhatsApp. */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  whatsappMessage:
    "Olá, Joana! Conheci seu trabalho através do site e gostaria de saber mais sobre os procedimentos e agendar uma avaliação.",
  email: "joverenucci@yahoo.com.br",
  instagram: "https://www.instagram.com/joanaverenucciestetica/",
  instagramHandle: "@joanaverenucciestetica",

  address: {
    street: "Rua José Manoel de Almeida, 105",
    district: "Das Lages",
    city: "Vargem Grande Paulista",
    state: "SP",
    country: "BR",
  },
  cnpj: "50.640.869/0001-79",

  /** VALIDAR: nota e quantidade conforme o material de referência. */
  rating: { value: 5.0, count: 52, show: true },

  /** Registro no conselho profissional — fornecido pela cliente. Deixe vazio até confirmar. */
  council: "",

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://joana-verenuci.vercel.app",
  demoMode: (process.env.NEXT_PUBLIC_DEMO_MODE ?? "true") !== "false",

  seo: {
    title: "Joana Verenuci | Estética Avançada em Vargem Grande Paulista",
    description:
      "Conheça o trabalho de Joana Verenuci em estética avançada em Vargem Grande Paulista. Atendimento personalizado e cuidados que valorizam sua beleza natural.",
  },
} as const;

export const images = {
  hero: { src: "/images/joana-hero.webp", w: 1370, h: 1148, alt: "Joana Verenuci, profissional de estética avançada, sorrindo com a mão apoiada no rosto" },
  about: { src: "/images/joana-sobre.webp", w: 1024, h: 1536, alt: "Retrato de Joana Verenuci vestindo blusa branca de renda e calça de alfaiataria" },
};

export const nav = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre mim" },
  { href: "#procedimentos", label: "Procedimentos" },
  { href: "#resultados", label: "Resultados" },
  { href: "#contato", label: "Contato" },
];

export const hero = {
  eyebrow: "Estética avançada em Vargem Grande Paulista",
  title: "Sua beleza, em sua",
  titleEm: "melhor essência.",
  subtitle:
    "Realce sua beleza natural e valorize sua individualidade com um atendimento personalizado, dedicado ao cuidado, à autoestima e à harmonia facial.",
  primary: "Agende sua avaliação",
  secondary: "Conheça os procedimentos",
  balloons: [
    { label: "Atendimento personalizado", tipTitle: "Atendimento personalizado", tip: "Cada plano de cuidados começa por uma avaliação individual." },
    { label: "Beleza natural", tipTitle: "Beleza natural", tip: "Valorização das suas características, sem descaracterizar a sua identidade." },
  ],
};

/** Texto em primeira pessoa: proposta de comunicação — VALIDAR com a profissional. */
export const about = {
  eyebrow: "Conheça quem cuida de você",
  title: "Beleza, cuidado e",
  titleEm: "propósito.",
  paragraphs: [
    "Sou Joana Verenuci, enfermeira e profissional da área de estética avançada. Acredito que a beleza está na individualidade de cada pessoa e que o cuidado estético deve respeitar suas características naturais.",
    "Minha proposta é oferecer um atendimento acolhedor e personalizado, compreendendo as necessidades e expectativas de cada paciente para desenvolver um plano de cuidados individualizado.",
    "Mais do que valorizar a aparência, acredito na importância de promover autoestima, confiança e bem-estar.",
  ],
  pillars: ["Atendimento personalizado", "Valorização da beleza natural", "Cuidado e responsabilidade"],
  cta: "Conheça meu trabalho",
};

/** VALIDAR: a oferta efetiva de cada procedimento deve ser confirmada pela profissional. */
export const procedures = [
  { title: "Harmonização facial", text: "Cuidados voltados à valorização das proporções e características individuais do rosto, respeitando sua identidade.", x: 63, y: 52 },
  { title: "Preenchimento labial", text: "Procedimentos voltados ao contorno, à definição e à harmonia dos lábios, conforme avaliação profissional.", x: 82, y: 63 },
  { title: "Contorno facial", text: "Abordagens estéticas destinadas à valorização das linhas e proporções faciais.", x: 70, y: 80 },
  { title: "Rejuvenescimento facial", text: "Cuidados individualizados voltados aos sinais do envelhecimento e à aparência da pele.", x: 70, y: 30 },
  { title: "Estética avançada personalizada", text: "Planejamento de cuidados estéticos considerando as características, necessidades e objetivos de cada paciente.", x: 38, y: 38 },
];

/**
 * Casos reais. As fotos originais foram apenas separadas na linha de divisão e reamostradas,
 * sem retoque, filtro ou IA. Identificações neutras até a profissional confirmar os procedimentos.
 * axis "x" = fotos lado a lado (slider horizontal); "y" = fotos empilhadas (slider vertical).
 */
export const cases = [
  { id: 1, title: "Perfil facial", axis: "x", w: 328, h: 772 },
  { id: 2, title: "Perfil facial II", axis: "x", w: 309, h: 771 },
  { id: 3, title: "Região labial", axis: "y", w: 625, h: 374 },
  { id: 4, title: "Terço inferior do rosto", axis: "y", w: 637, h: 382 },
  { id: 5, title: "Região labial frontal", axis: "y", w: 637, h: 390 },
] as const;

export const benefits = [
  { title: "Individualidade", text: "Cada atendimento considera as características e necessidades de cada pessoa.", icon: "individuality" },
  { title: "Naturalidade", text: "Valorização da beleza sem descaracterizar a identidade individual.", icon: "nature" },
  { title: "Acolhimento", text: "Uma experiência de atendimento pautada pela escuta e pelo respeito.", icon: "care" },
  { title: "Responsabilidade", text: "Planejamento individualizado e orientação profissional em todas as etapas.", icon: "responsibility" },
] as const;

export const journey = [
  { title: "Avaliação individualizada", text: "Momento dedicado a conhecer suas necessidades, expectativas e características." },
  { title: "Planejamento personalizado", text: "Definição das possibilidades de cuidados mais adequadas para cada caso." },
  { title: "Atendimento e orientações", text: "Realização dos cuidados indicados e orientações relacionadas ao atendimento." },
];

export const faq = [
  { q: "Como agendar uma avaliação?", a: "Entre em contato pelos canais de atendimento disponíveis para consultar horários e solicitar uma avaliação." },
  { q: "Qual procedimento é mais indicado para mim?", a: "A indicação depende de uma avaliação individualizada, considerando suas características, histórico e objetivos." },
  { q: "Os resultados são iguais para todas as pessoas?", a: "Não. Cada organismo apresenta características individuais, e os resultados podem variar." },
  { q: "Onde fica o espaço de atendimento?", a: "Na Rua José Manoel de Almeida, 105, em Vargem Grande Paulista, São Paulo." },
  { q: "Posso esclarecer dúvidas antes de agendar?", a: "Sim. Entre em contato para solicitar informações e orientações sobre o atendimento." },
];

/** Somente depoimentos reais e autorizados. Enquanto vazio, exibe apenas a avaliação geral. */
export const testimonials: { name: string; text: string }[] = [];

export const marqueeWords = ["Individualidade", "Naturalidade", "Acolhimento", "Responsabilidade", "Autoestima", "Harmonia"];
