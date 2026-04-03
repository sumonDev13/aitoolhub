export default function Hero() {
  return (
    <section
      className="grid-bg"
      style={{
        position: "relative",
        padding: "100px 24px 80px",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Glow orbs */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,61,0,0.12) 0%, rgba(108,99,255,0.06) 50%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-50px",
          right: "-100px",
          width: "400px",
          height: "400px",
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
            padding: "6px 16px",
            marginBottom: "32px",
            fontSize: "13px",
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
          Updated weekly · 200+ tools curated
        </div>

        {/* Headline */}
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(56px, 10vw, 96px)",
            lineHeight: 0.95,
            marginBottom: "24px",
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
            fontSize: "18px",
            color: "rgba(240,240,248,0.55)",
            maxWidth: "520px",
            margin: "0 auto 40px",
            lineHeight: 1.6,
            fontWeight: 400,
          }}
        >
          Curated AI tools for students, developers, writers, and marketers.
          Free, freemium, and paid — ranked by real usage.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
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
              fontSize: "15px",
              padding: "13px 28px",
              borderRadius: "12px",
              boxShadow: "0 0 30px rgba(255,61,0,0.35)",
              transition: "all 0.2s",
            }}
          >
            Browse All Tools →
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
              fontSize: "15px",
              padding: "13px 28px",
              borderRadius: "12px",
              transition: "all 0.2s",
            }}
          >
            Submit Your Tool
          </a>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: "40px",
            justifyContent: "center",
            marginTop: "60px",
            flexWrap: "wrap",
          }}
        >
          {[
            { n: "200+", label: "Tools Listed" },
            { n: "12", label: "Categories" },
            { n: "50K+", label: "Monthly Readers" },
            { n: "Free", label: "Always" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div
                className="font-display"
                style={{ fontSize: "32px", color: "#F0F0F8", letterSpacing: "0.02em" }}
              >
                {s.n}
              </div>
              <div style={{ fontSize: "12px", color: "rgba(240,240,248,0.4)", marginTop: "2px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}