"use client";

import { Tool } from "@/lib/tools";

interface ToolCardProps {
  tool: Tool;
  index: number;
}

export default function ToolCard({ tool, index }: ToolCardProps) {
  return (
    <div
      style={{
        background: "rgba(17,17,24,0.9)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "16px",
        padding: "20px",
        transition: "all 0.2s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,61,0,0.3)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: "14px", marginBottom: "12px" }}>
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.04)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            flexShrink: 0,
          }}
        >
          {tool.logo}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <h3 style={{ fontSize: "16px", fontWeight: 600, color: "#F0F0F8", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {tool.name}
            </h3>
            {tool.badge && (
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  padding: "2px 6px",
                  borderRadius: "4px",
                  background: tool.badge === "Hot" ? "rgba(255,61,0,0.15)" : tool.badge === "New" ? "rgba(0,200,150,0.15)" : "rgba(108,99,255,0.15)",
                  color: tool.badge === "Hot" ? "#FF3D00" : tool.badge === "New" ? "#00C896" : "#6C63FF",
                  letterSpacing: "0.05em",
                }}
              >
                {tool.badge}
              </span>
            )}
          </div>
          <p style={{ fontSize: "13px", color: "rgba(240,240,248,0.5)", margin: 0 }}>
            {tool.tagline}
          </p>
        </div>
      </div>

      <p style={{ fontSize: "13px", color: "rgba(240,240,248,0.45)", lineHeight: 1.5, marginBottom: "16px" }}>
        {tool.description}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
        {tool.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: "11px",
              color: "rgba(240,240,248,0.4)",
              background: "rgba(255,255,255,0.04)",
              padding: "4px 8px",
              borderRadius: "100px",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "12px", color: "rgba(240,240,248,0.4)" }}>
            <span style={{ color: "#F9C74F" }}>★</span> {tool.rating}
          </span>
          <span style={{ fontSize: "12px", color: "rgba(240,240,248,0.4)" }}>
            {tool.users} users
          </span>
        </div>
        <span
          style={{
            fontSize: "11px",
            fontWeight: 600,
            color: tool.pricing === "Free" ? "#00C896" : tool.pricing === "Freemium" ? "#43BCCD" : "#F9C74F",
            background: tool.pricing === "Free" ? "rgba(0,200,150,0.12)" : tool.pricing === "Freemium" ? "rgba(67,188,205,0.12)" : "rgba(249,199,79,0.12)",
            padding: "4px 10px",
            borderRadius: "100px",
          }}
        >
          {tool.pricing}
        </span>
      </div>

      <a
        href={tool.affiliateUrl || tool.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          e.stopPropagation();
        }}
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "16px",
        }}
      />
    </div>
  );
}
