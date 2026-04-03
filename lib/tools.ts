export type Category = {
  id: string;
  label: string;
  emoji: string;
  color: string;
};

export type Tool = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  categories: string[];
  tags: string[];
  url: string;
  affiliateUrl?: string;
  pricing: "Free" | "Freemium" | "Paid" | "Free Trial";
  rating: number;
  users: string;
  badge?: "Sponsored" | "Hot" | "New" | "Editor's Pick";
  logo: string;
  featured?: boolean;
};

export const categories: Category[] = [
  { id: "all", label: "All Tools", emoji: "⚡", color: "#FF3D00" },
  { id: "students", label: "For Students", emoji: "🎓", color: "#00C896" },
  { id: "developers", label: "For Developers", emoji: "💻", color: "#6C63FF" },
  { id: "writers", label: "For Writers", emoji: "✍️", color: "#FF6B35" },
  { id: "designers", label: "For Designers", emoji: "🎨", color: "#FF3CAC" },
  { id: "marketers", label: "For Marketers", emoji: "📈", color: "#F9C74F" },
  { id: "productivity", label: "Productivity", emoji: "🚀", color: "#43BCCD" },
];

export const tools: Tool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    tagline: "The OG AI assistant for everything",
    description:
      "OpenAI's flagship AI chatbot — write essays, debug code, brainstorm ideas, and have full conversations with GPT-4o.",
    categories: ["students", "developers", "writers", "productivity"],
    tags: ["chat", "writing", "coding", "research"],
    url: "https://chat.openai.com",
    affiliateUrl: "https://chat.openai.com",
    pricing: "Freemium",
    rating: 4.9,
    users: "100M+",
    badge: "Hot",
    logo: "🤖",
    featured: true,
  },
  {
    id: "claude",
    name: "Claude",
    tagline: "Smarter reasoning, longer context",
    description:
      "Anthropic's Claude excels at long-form analysis, coding, and nuanced writing with 200K token context windows.",
    categories: ["students", "developers", "writers", "productivity"],
    tags: ["chat", "coding", "analysis", "writing"],
    url: "https://claude.ai",
    affiliateUrl: "https://claude.ai",
    pricing: "Freemium",
    rating: 4.8,
    users: "10M+",
    badge: "Editor's Pick",
    logo: "✨",
    featured: true,
  },
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    tagline: "AI pair programmer inside your IDE",
    description:
      "Autocomplete entire functions, generate tests, and fix bugs directly in VS Code, JetBrains, and more.",
    categories: ["developers"],
    tags: ["coding", "autocomplete", "IDE", "testing"],
    url: "https://github.com/features/copilot",
    affiliateUrl: "https://github.com/features/copilot",
    pricing: "Freemium",
    rating: 4.7,
    users: "1M+",
    badge: "Hot",
    logo: "🐙",
    featured: true,
  },
  {
    id: "perplexity",
    name: "Perplexity AI",
    tagline: "AI-powered search with real sources",
    description:
      "Search the web with AI. Get cited answers, follow-up questions, and research summaries in seconds.",
    categories: ["students", "writers", "marketers"],
    tags: ["search", "research", "citations"],
    url: "https://perplexity.ai",
    affiliateUrl: "https://perplexity.ai",
    pricing: "Freemium",
    rating: 4.7,
    users: "15M+",
    badge: "Hot",
    logo: "🔍",
    featured: true,
  },
  {
    id: "midjourney",
    name: "Midjourney",
    tagline: "Stunning AI art from text prompts",
    description:
      "The gold standard for AI image generation. Create breathtaking visuals for any project via Discord.",
    categories: ["designers", "marketers"],
    tags: ["image generation", "art", "design", "creative"],
    url: "https://midjourney.com",
    pricing: "Paid",
    rating: 4.8,
    users: "20M+",
    badge: "Hot",
    logo: "🎨",
  },
  {
    id: "notion-ai",
    name: "Notion AI",
    tagline: "AI built right into your workspace",
    description:
      "Write, summarize, brainstorm, and translate directly within Notion. No copy-paste needed.",
    categories: ["students", "writers", "productivity"],
    tags: ["writing", "notes", "productivity", "summarize"],
    url: "https://notion.so/product/ai",
    pricing: "Freemium",
    rating: 4.5,
    users: "4M+",
    logo: "📝",
  },
  {
    id: "v0",
    name: "v0 by Vercel",
    tagline: "Generate UI components with a prompt",
    description:
      "Type a description, get production-ready React + Tailwind components instantly. Ship UIs 10x faster.",
    categories: ["developers", "designers"],
    tags: ["UI", "React", "components", "design"],
    url: "https://v0.dev",
    pricing: "Freemium",
    rating: 4.6,
    users: "500K+",
    badge: "New",
    logo: "▲",
  },
  {
    id: "grammarly",
    name: "Grammarly",
    tagline: "AI writing assistant for clarity",
    description:
      "Real-time grammar, tone, and clarity suggestions for emails, essays, and anything you write.",
    categories: ["students", "writers"],
    tags: ["writing", "grammar", "editing", "productivity"],
    url: "https://grammarly.com",
    pricing: "Freemium",
    rating: 4.5,
    users: "30M+",
    logo: "📖",
  },
  {
    id: "cursor",
    name: "Cursor",
    tagline: "AI-first code editor",
    description:
      "A VS Code fork with deep AI integration — chat with your codebase, auto-edit, and write code at warp speed.",
    categories: ["developers"],
    tags: ["coding", "IDE", "editor", "AI coding"],
    url: "https://cursor.sh",
    pricing: "Freemium",
    rating: 4.8,
    users: "1M+",
    badge: "Hot",
    logo: "⚡",
    featured: true,
  },
  {
    id: "canva-ai",
    name: "Canva AI",
    tagline: "Design anything with AI magic",
    description:
      "Magic Design, text-to-image, background removal, and AI writing — all inside Canva's familiar editor.",
    categories: ["designers", "marketers", "students"],
    tags: ["design", "image generation", "marketing", "social media"],
    url: "https://canva.com",
    pricing: "Freemium",
    rating: 4.6,
    users: "150M+",
    logo: "🎭",
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    tagline: "Hyper-realistic AI voice generation",
    description:
      "Clone voices, create audiobooks, and generate studio-quality voiceovers from text in 30+ languages.",
    categories: ["writers", "marketers"],
    tags: ["voice", "audio", "text-to-speech", "content"],
    url: "https://elevenlabs.io",
    pricing: "Freemium",
    rating: 4.7,
    users: "1M+",
    badge: "New",
    logo: "🎙️",
  },
  {
    id: "gamma",
    name: "Gamma",
    tagline: "AI slides & presentations instantly",
    description:
      "Go from prompt to polished presentation in under a minute. Beautiful decks, docs, and webpages.",
    categories: ["students", "marketers", "productivity"],
    tags: ["presentations", "slides", "productivity"],
    url: "https://gamma.app",
    pricing: "Freemium",
    rating: 4.5,
    users: "2M+",
    badge: "Hot",
    logo: "📊",
  },
];