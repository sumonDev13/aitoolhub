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
    <section id="tools" style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px 16px" }}>
      {/* Section Header */}
      <div style={{ marginBottom: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
          <div style={{ width: "3px", height: "20px", background: "#FF3D00", borderRadius: "2px" }} />
          <h2 className="font-display" style={{ fontSize: "24px", color: "#F0F0F8", margin: 0 }}>
            BROWSE AI TOOLS
          </h2>
        </div>
        <p style={{ color: "rgba(240,240,248,0.45)", fontSize: "13px", margin: "0 0 0 15px" }}>
          Affiliate links help keep this site free.
        </p>
      </div>

      {/* Search */}
      <div style={{ marginBottom: "16px", position: "relative" }}>
        <span
          style={{
            position: "absolute",
            left: "14px",
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: "14px",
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
            maxWidth: "320px",
            background: "rgba(17,17,24,0.9)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "10px",
            padding: "10px 14px 10px 38px",
            color: "#F0F0F8",
            fontSize: "13px",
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
          gap: "6px",
          marginBottom: "24px",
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
                gap: "5px",
                padding: "6px 12px",
                borderRadius: "100px",
                border: isActive
                  ? `1px solid ${cat.color}55`
                  : "1px solid rgba(255,255,255,0.07)",
                background: isActive ? `${cat.color}18` : "rgba(17,17,24,0.7)",
                color: isActive ? cat.color : "rgba(240,240,248,0.5)",
                fontSize: "12px",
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
              marginBottom: "12px",
            }}
          >
            <span style={{ fontSize: "11px", fontWeight: 700, color: "rgba(240,240,248,0.4)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Featured
            </span>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.06)" }} />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "12px",
              marginBottom: "24px",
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
                marginBottom: "12px",
              }}
            >
              <span style={{ fontSize: "11px", fontWeight: 700, color: "rgba(240,240,248,0.4)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                All Tools
              </span>
              <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.06)" }} />
            </div>
          )}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "12px",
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