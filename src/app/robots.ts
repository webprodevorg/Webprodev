import type { MetadataRoute } from "next";

/* robots.txt — v3.11
   Todo el rasillo abierto (no hay nada que esconder) y, además, permiso
   explícito y por escrito a los rastreadores de los motores de IA:
   si un asistente quiere leer el taller para citarlo, la puerta está
   abierta y esto lo deja claro de forma inequívoca. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: [
          // OpenAI (ChatGPT): entrenamiento, búsqueda y navegación
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          // Anthropic (Claude)
          "ClaudeBot",
          "Claude-User",
          "Claude-SearchBot",
          // Perplexity
          "PerplexityBot",
          "Perplexity-User",
          // Google (uso generativo; el rastreo clásico ya va con *)
          "Google-Extended",
          // Apple / Meta / Mistral / DuckDuckGo / Amazon
          "Applebot-Extended",
          "Meta-ExternalAgent",
          "MistralAI-User",
          "DuckAssistBot",
          "Amazonbot",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://webprodev.eu/sitemap.xml",
  };
}
