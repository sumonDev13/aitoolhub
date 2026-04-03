"use client";

import { useState, useMemo } from "react";
import { tools, categories } from "@/lib/tools";
import ToolCard from "./ToolCard";

export default function ToolsGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return tools.filter((tool) => {
      const matchesCategory =
        activeCategory === "all" || tool.categories.includes(activeCategory);
      const matchesSearch =
        !searchQuery ||
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const featured = filtered.filter((t) => t.featured);
  const rest = filtered.filter((t) => !t.featured);

  return (
    <section id="tools" style={{ maxWidth: "1280px", margin: "0 auto", padding: "60px 24px" }}>
      {/* Section Header */}
      <div style={{ marginBottom: "40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
          <div style={{ width: "3px", height: "24px", background: "#FF3D00", borderRadius: "2px" }} />
          <h2 className="font-display" style={{ fontSize: "36px", color: "#F0F0F8", margin: 0 }}>
            BROWSE AI TOOLS
          </h2>
        </div>
        <p style={{ color: "rgba(240,240,248,0.45)", fontSize: "15px", margin: "0 0 0 15px" }}>
          Affiliate links help keep this site free — we only list tools we&apos;d actually use.
        </p>
      </div>

      {/* Search */}
      <div style={{ marginBottom: "24px", position: "relative" }}>
        <span
          style={{
            position: "absolute",
            left: "16px",
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: "16px",
            pointerEvents: "none",
          }}
        >
          🔍
        </span>
        <input
          type="text"
          placeholder="Search tools..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: "100%",
            maxWidth: "400px",
            background: "rgba(17,17,24,0.9)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "12px",
            padding: "12px 16px 12px 44px",
            color: "#F0F0F8",
            fontSize: "14px",
            outline: "none",
            transition: "border-color 0.2s",
          }}
          onFocus={(e) => (e.target.style.borderColor = "rgba(255,61,0,0.4)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
        />
      </div>

      {/* Category Pills */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "40px",
          flexWrap: "wrap",
        }}
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                borderRadius: "100px",
                border: isActive
                  ? `1px solid ${cat.color}55`
                  : "1px solid rgba(255,255,255,0.07)",
                background: isActive ? `${cat.color}18` : "rgba(17,17,24,0.7)",
                color: isActive ? cat.color : "rgba(240,240,248,0.5)",
                fontSize: "13px",
                fontWeight: isActive ? 600 : 400,
                cursor: "pointer",
                transition: "all 0.15s",
                fontFamily: "inherit",
              }}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Featured Tools */}
      {featured.length > 0 && (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "16px",
            }}
          >
            <span style={{ fontSize: "12px", fontWeight: 700, color: "rgba(240,240,248,0.4)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Featured
            </span>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.06)" }} />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "16px",
              marginBottom: "40px",
            }}
          >
            {featured.map((tool, i) => (
              <ToolCard key={tool.id} tool={tool} index={i} />
            ))}
          </div>
        </>
      )}

      {/* All Tools */}
      {rest.length > 0 && (
        <>
          {featured.length > 0 && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "16px",
              }}
            >
              <span style={{ fontSize: "12px", fontWeight: 700, color: "rgba(240,240,248,0.4)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                All Tools
              </span>
              <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.06)" }} />
            </div>
          )}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "16px",
            }}
          >
            {rest.map((tool, i) => (
              <ToolCard key={tool.id} tool={tool} index={featured.length + i} />
            ))}
          </div>
        </>
      )}

      {filtered.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "80px 0",
            color: "rgba(240,240,248,0.35)",
          }}
        >
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
          <p style={{ fontSize: "16px" }}>No tools found. Try a different search.</p>
        </div>
      )}
    </section>
  );
}