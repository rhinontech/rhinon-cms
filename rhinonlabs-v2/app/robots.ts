import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Internal routes no crawler needs. /unsubscribe is not listed because the page sets noindex
// itself, and a crawler can only see that if it is allowed to open the page.
const PRIVATE = ["/api"];

// AI search and assistant crawlers, explicitly welcomed: being readable by these is what lets
// ChatGPT, Claude, Perplexity, Gemini and Apple cite Rhinon Labs in their answers.
const AI_CRAWLERS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",       // OpenAI
  "ClaudeBot", "Claude-SearchBot", "Claude-User",  // Anthropic
  "PerplexityBot", "Perplexity-User",              // Perplexity
  "Google-Extended",                               // Gemini / Vertex AI
  "Applebot", "Applebot-Extended",                 // Apple Intelligence
  "Bingbot",                                       // Bing, Copilot and ChatGPT search
  "DuckAssistBot", "MistralAI-User", "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
