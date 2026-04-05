"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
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
          padding: "0 16px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "6px",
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
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            background: "transparent",
            border: "none",
            color: "#F0F0F8",
            fontSize: "24px",
            cursor: "pointer",
            padding: "8px",
          }}
          className="mobile-menu-btn"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <a
            href="#tools"
            className="nav-link"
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
            className="nav-link"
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
            className="nav-link"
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

      {/* Mobile menu */}
      <div
        className="mobile-menu"
        style={{
          display: menuOpen ? "block" : "none",
          background: "rgba(10,10,15,0.98)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "16px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <a href="#tools" onClick={() => setMenuOpen(false)} style={{ color: "rgba(240,240,248,0.7)", textDecoration: "none", fontSize: "15px", fontWeight: 500, padding: "12px", borderRadius: "8px", background: "rgba(255,255,255,0.03)" }}>Browse</a>
          <a href="#newsletter" onClick={() => setMenuOpen(false)} style={{ color: "rgba(240,240,248,0.7)", textDecoration: "none", fontSize: "15px", fontWeight: 500, padding: "12px", borderRadius: "8px", background: "rgba(255,255,255,0.03)" }}>Newsletter</a>
          <a href="mailto:advertise@aitoolshub.com" style={{ background: "#FF3D00", color: "#fff", textDecoration: "none", fontSize: "15px", fontWeight: 600, padding: "12px", borderRadius: "8px", textAlign: "center" }}>Advertise</a>
        </div>
      </div>
    </nav>
  );
}
