"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section
      id="newsletter"
      style={{
        padding: "80px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 100%, rgba(108,99,255,0.08) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "560px",
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div style={{ fontSize: "40px", marginBottom: "20px" }}>📬</div>
        <h2
          className="font-display"
          style={{ fontSize: "clamp(32px, 5vw, 52px)", color: "#F0F0F8", marginBottom: "12px" }}
        >
          NEW AI TOOLS, EVERY WEEK
        </h2>
        <p style={{ color: "rgba(240,240,248,0.5)", fontSize: "16px", marginBottom: "32px", lineHeight: 1.6 }}>
          Join 5,000+ readers who discover the best AI tools before everyone else.
          No spam. Unsubscribe anytime.
        </p>

        {submitted ? (
          <div
            style={{
              background: "rgba(0,200,150,0.1)",
              border: "1px solid rgba(0,200,150,0.25)",
              borderRadius: "14px",
              padding: "20px 32px",
              color: "#00C896",
              fontWeight: 600,
              fontSize: "16px",
            }}
          >
            ✓ You&apos;re in! First issue lands next Monday.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              gap: "10px",
              background: "rgba(17,17,24,0.8)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "14px",
              padding: "6px",
              flexWrap: "wrap",
            }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                flex: 1,
                minWidth: "200px",
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#F0F0F8",
                fontSize: "15px",
                padding: "10px 14px",
                fontFamily: "inherit",
              }}
            />
            <button
              type="submit"
              style={{
                background: "#FF3D00",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "12px 24px",
                fontWeight: 700,
                fontSize: "14px",
                cursor: "pointer",
                fontFamily: "inherit",
                whiteSpace: "nowrap",
                boxShadow: "0 0 20px rgba(255,61,0,0.3)",
              }}
            >
              Subscribe Free →
            </button>
          </form>
        )}
      </div>
    </section>
  );
}