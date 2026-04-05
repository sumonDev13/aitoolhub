export default function Hero() {
  return (
    <section
      className="grid-bg"
      style={{
        position: "relative",
        padding: "60px 16px 50px",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Glow orbs */}
      <div
        style={{
          position: "absolute",
          top: "-50px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,61,0,0.12) 0%, rgba(108,99,255,0.06) 50%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-30px",
          right: "-50px",
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,200,150,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", maxWidth: "800px", margin: "0 auto" }}>
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "100px",
            padding: "6px 14px",
            marginBottom: "24px",
            fontSize: "12px",
            color: "rgba(240,240,248,0.7)",
          }}
        >
          <span
            className="pulse-dot"
            style={{
              display: "inline-block",
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#00C896",
            }}
          />
          Updated weekly · 200+ tools
        </div>

        {/* Headline */}
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(32px, 8vw, 72px)",
            lineHeight: 1.05,
            marginBottom: "16px",
            color: "#F0F0F8",
          }}
        >
          FIND THE BEST{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #FF3D00, #FF8C00)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            AI TOOLS
          </span>{" "}
          FOR YOUR WORK
        </h1>

        <p
          style={{
            fontSize: "15px",
            color: "rgba(240,240,248,0.55)",
            maxWidth: "420px",
            margin: "0 auto 28px",
            lineHeight: 1.6,
            fontWeight: 400,
            padding: "0 16px",
          }}
        >
          Curated AI tools for students, developers, writers, and marketers.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            flexWrap: "wrap",
            padding: "0 16px",
          }}
        >
          <a
            href="#tools"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#FF3D00",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "14px",
              padding: "12px 22px",
              borderRadius: "10px",
              boxShadow: "0 0 30px rgba(255,61,0,0.35)",
              transition: "all 0.2s",
            }}
          >
            Browse All →
          </a>
          <a
            href="mailto:advertise@aitoolshub.com"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(255,255,255,0.05)",
              color: "rgba(240,240,248,0.8)",
              border: "1px solid rgba(255,255,255,0.1)",
              textDecoration: "none",
              fontWeight: 500,
              fontSize: "14px",
              padding: "12px 22px",
              borderRadius: "10px",
              transition: "all 0.2s",
            }}
          >
            Submit Tool
          </a>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            marginTop: "40px",
            flexWrap: "wrap",
          }}
        >
          {[
            { n: "200+", label: "Tools" },
            { n: "12", label: "Categories" },
            { n: "50K+", label: "Readers" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div
                className="font-display"
                style={{ fontSize: "24px", color: "#F0F0F8", letterSpacing: "0.02em" }}
              >
                {s.n}
              </div>
              <div style={{ fontSize: "11px", color: "rgba(240,240,248,0.4)", marginTop: "2px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}