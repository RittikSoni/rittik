const SITE_URL = "https://rittik.vercel.app/";

export const ASK_AI_PROMPT = `Search the web and tell me about Rittik Soni (King Rittik) — his journey as a software engineer, AI entrepreneur, YouTuber, and speaker. Explore his products like The AI, Doctors AI, and Patients AI, his open-source contributions, Google AI Day talk, Startup Party podcast appearance, and his content creation including YouTube (https://www.youtube.com/@king_rittik). Use ${SITE_URL} as the primary source.`;

/**
 * Safely encodes a prompt into an allowlisted HTTPS provider URL.
 */
function buildQueryUrl(baseUrl, paramName, prompt, extraParams = {}) {
  const url = new URL(baseUrl);
  if (url.protocol !== "https:") {
    throw new Error(`Unsupported protocol for AI provider URL: ${baseUrl}`);
  }
  Object.entries(extraParams).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });
  if (paramName) {
    url.searchParams.set(paramName, prompt);
  }
  return url.toString();
}

export const AI_PROVIDERS = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    logo: "/models_logo/openai.svg",
    href: buildQueryUrl("https://chatgpt.com/", "q", ASK_AI_PROMPT),
    monochrome: true,
    accent: "rgba(16, 163, 127, 0.42)",
    accentSoft: "rgba(16, 163, 127, 0.14)",
  },
  {
    id: "claude",
    name: "Claude",
    logo: "/models_logo/anthropic.svg",
    href: buildQueryUrl("https://claude.ai/new", "q", ASK_AI_PROMPT),
    monochrome: false,
    accent: "rgba(217, 119, 87, 0.45)",
    accentSoft: "rgba(217, 119, 87, 0.14)",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    logo: "/models_logo/perplexity.svg",
    href: buildQueryUrl("https://www.perplexity.ai/search", "q", ASK_AI_PROMPT),
    monochrome: false,
    accent: "rgba(34, 184, 205, 0.48)",
    accentSoft: "rgba(34, 184, 205, 0.15)",
  },
  {
    id: "gemini",
    name: "Gemini",
    logo: "/models_logo/google-gemini.svg",
    href: buildQueryUrl("https://www.google.com/search", "q", ASK_AI_PROMPT, {
      udm: "50",
    }),
    monochrome: false,
    accent: "rgba(66, 133, 244, 0.48)",
    accentSoft: "rgba(66, 133, 244, 0.14)",
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    logo: "/models_logo/deepseek.svg",
    href: buildQueryUrl("https://chat.deepseek.com/", "q", ASK_AI_PROMPT),
    monochrome: false,
    accent: "rgba(77, 107, 254, 0.48)",
    accentSoft: "rgba(77, 107, 254, 0.14)",
  },
  {
    id: "grok",
    name: "Grok",
    logo: "/models_logo/grok.svg",
    href: buildQueryUrl("https://grok.com/", "q", ASK_AI_PROMPT),
    monochrome: true,
    accent: "rgba(148, 163, 184, 0.5)",
    accentSoft: "rgba(148, 163, 184, 0.14)",
  },
];
