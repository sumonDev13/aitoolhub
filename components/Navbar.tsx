"use client";

"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,10,15,0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #FF3D00, #FF8C00)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
            }}
          >
            ⚡
          </div>
          <span className="font-display" style={{ fontSize: "22px", color: "#F0F0F8", letterSpacing: "0.05em" }}>
            AITOOLSHUB
          </span>
          <span
            style={{
              fontSize: "10px",
              fontWeight: 600,
              background: "rgba(255,61,0,0.15)",
              color: "#FF3D00",
              border: "1px solid rgba(255,61,0,0.3)",
              borderRadius: "4px",
              padding: "2px 6px",
              letterSpacing: "0.08em",
            }}
          >
            BETA
          </span>
        </a>

        {/* Nav Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <a
            href="#tools"
            style={{
              color: "rgba(240,240,248,0.6)",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
              padding: "6px 12px",
              borderRadius: "8px",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.color = "#F0F0F8";
              (e.target as HTMLElement).style.background = "rgba(255,255,255,0.05)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.color = "rgba(240,240,248,0.6)";
              (e.target as HTMLElement).style.background = "transparent";
            }}
          >
            Browse
          </a>
          <a
            href="#newsletter"
            style={{
              color: "rgba(240,240,248,0.6)",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
              padding: "6px 12px",
              borderRadius: "8px",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.color = "#F0F0F8";
              (e.target as HTMLElement).style.background = "rgba(255,255,255,0.05)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.color = "rgba(240,240,248,0.6)";
              (e.target as HTMLElement).style.background = "transparent";
            }}
          >
            Newsletter
          </a>
          <a
            href="mailto:advertise@aitoolshub.com"
            style={{
              background: "rgba(255,61,0,0.12)",
              color: "#FF3D00",
              border: "1px solid rgba(255,61,0,0.25)",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 600,
              padding: "7px 16px",
              borderRadius: "8px",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.background = "rgba(255,61,0,0.2)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.background = "rgba(255,61,0,0.12)";
            }}
          >
            Advertise
          </a>
        </div>
      </div>
    </nav>
  );
}