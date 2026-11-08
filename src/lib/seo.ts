// Textos e endereços usados pelos buscadores (title, description, Open Graph, JSON-LD, sitemap e robots).
export const SITE_URL = "https://kitescola.biazin.com.br";

/** Até 60 caracteres, com o termo de busca primeiro. */
export const TITULO = "Comparar preço de material escolar · KitEscola";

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
