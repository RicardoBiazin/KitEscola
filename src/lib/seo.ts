import type { Metadata } from "next";

// Textos e endereços usados pelos buscadores (title, description, Open Graph, JSON-LD, sitemap e robots).
export const SITE_URL = "https://kitescola.biazin.com.br";

/** Até 60 caracteres, com o termo de busca primeiro. */
export const TITULO = "Comparar preço de material escolar · KitEscola";

/** Imagem de compartilhamento (1200x630, em public/og.png) e textos para o Open Graph e o cartão do Twitter. */
export const OG_IMAGEM = `${SITE_URL}/og.png`;
export const OG_LARGURA = 1200;
export const OG_ALTURA = 630;
export const OG_ALT = "KitEscola: compare a lista de material escolar e monte o carrinho mais barato";

/** Site principal e página desta ferramenta nele (links do rodapé). */
export const SITE_PRINCIPAL_URL = "https://biazin.com.br/";
export const FERRAMENTA_URL = "https://biazin.com.br/ferramentas/kitescola/";

/** Entre 140 e 160 caracteres. */
export const DESCRICAO =
  "Informe a lista de material escolar e o CEP: o KitEscola compara preços em várias lojas, soma o frete e monta o carrinho mais barato. Grátis.";

/** Rastreadores de IA liberados no robots.txt (busca e treinamento), para o site ser citado por assistentes. */
export const RASTREADORES_IA = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "Meta-ExternalAgent", "CCBot", "MistralAI-User",
];

/** Páginas públicas reais. Hoje o app tem só a home; as rotas /api/* não entram. */
export const PAGINAS_PUBLICAS = ["/"];

/** Dados estruturados (schema.org) da home. */
export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "KitEscola",
    url: `${SITE_URL}/`,
    description: DESCRICAO,
    applicationCategory: "ShoppingApplication",
    operatingSystem: "Any",
    inLanguage: "pt-BR",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
  };
}

/** Metadata do layout raiz (title, description, canonical, Open Graph e cartão do Twitter com a og:image). */
export function metadataSite(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: TITULO,
    description: DESCRICAO,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: "/",
      siteName: "KitEscola",
      title: TITULO,
      description: DESCRICAO,
      images: [{ url: OG_IMAGEM, width: OG_LARGURA, height: OG_ALTURA, alt: OG_ALT, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: TITULO,
      description: DESCRICAO,
      images: [{ url: OG_IMAGEM, width: OG_LARGURA, height: OG_ALTURA, alt: OG_ALT }],
    },
    robots: { index: true, follow: true },
  };
}
