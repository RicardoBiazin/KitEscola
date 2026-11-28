// Cloudflare Web Analytics (sem cookies). O token do site é público: vai no HTML de qualquer forma.
export const CF_BEACON_TOKEN = "1cb3dfeac5cd4b4e8fc73b624c79ba8f";
export const CF_BEACON_SRC = "https://static.cloudflareinsights.com/beacon.min.js";
// O beacon carrega o script de static.cloudflareinsights.com e envia as métricas para cloudflareinsights.com.
export const CF_SCRIPT_HOST = "https://static.cloudflareinsights.com";
export const CF_CONNECT_HOST = "https://cloudflareinsights.com";
export const CF_BEACON_DATA = JSON.stringify({ token: CF_BEACON_TOKEN });
