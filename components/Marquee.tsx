const tickers = [
  "🤖 ChatGPT",
  "✨ Claude",
  "🔍 Perplexity",
  "⚡ Cursor",
  "▲ v0 by Vercel",
  "🎨 Midjourney",
  "📊 Gamma",
  "🎙️ ElevenLabs",
  "🐙 GitHub Copilot",
  "📝 Notion AI",
  "🎭 Canva AI",
  "📖 Grammarly",
  "🤖 ChatGPT",
  "✨ Claude",
  "🔍 Perplexity",
  "⚡ Cursor",
  "▲ v0 by Vercel",
  "🎨 Midjourney",
  "📊 Gamma",
  "🎙️ ElevenLabs",
  "🐙 GitHub Copilot",
  "📝 Notion AI",
  "🎭 Canva AI",
  "📖 Grammarly",
];

export default function Marquee() {
  return (
    <div
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(17,17,24,0.5)",
        overflow: "hidden",
        padding: "14px 0",
        position: "relative",
      }}
    >
      {/* Fade edges */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "80px",
          background: "linear-gradient(to right, #0A0A0F, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "80px",
          background: "linear-gradient(to left, #0A0A0F, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <div className="marquee-track" style={{ display: "flex", gap: "0", width: "max-content" }}>
        {tickers.map((item, i) => (
          <span
            key={i}
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: "rgba(240,240,248,0.45)",
              whiteSpace: "nowrap",
              padding: "0 20px",
              borderRight: "1px solid rgba(255,255,255,0.06)",
              letterSpacing: "0.02em",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}