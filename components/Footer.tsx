"use client";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "40px 24px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "7px",
              background: "linear-gradient(135deg, #FF3D00, #FF8C00)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
            }}
          >
            ⚡
          </div>
          <span className="font-display" style={{ fontSize: "18px", color: "#F0F0F8", letterSpacing: "0.05em" }}>
            AITOOLSHUB
          </span>
        </div>

        <p
          style={{
            fontSize: "13px",
            color: "rgba(240,240,248,0.35)",
            maxWidth: "480px",
            margin: "0 auto 24px",
            lineHeight: 1.7,
          }}
        >
          Some links on this site are affiliate links. We may earn a commission at no extra cost to you.
          This helps keep AIToolsHub free and updated.
        </p>

        <div
          style={{
            display: "flex",
            gap: "24px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "24px",
          }}
        >
          {[
            { label: "Advertise", href: "mailto:advertise@aitoolshub.com" },
            { label: "Submit Tool", href: "mailto:submit@aitoolshub.com" },
            { label: "Privacy", href: "#" },
            { label: "Affiliate Disclosure", href: "#" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                fontSize: "13px",
                color: "rgba(240,240,248,0.4)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "rgba(240,240,248,0.8)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(240,240,248,0.4)")}
            >
              {l.label}
            </a>
          ))}
        </div>

        <p style={{ fontSize: "12px", color: "rgba(240,240,248,0.2)", margin: 0 }}>
          © {new Date().getFullYear()} AIToolsHub. Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}