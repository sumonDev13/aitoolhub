export default function SponsoredBanner() {
  return (
    <div
      style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "0 24px 24px",
      }}
    >
      <a
        href="mailto:advertise@aitoolshub.com"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
          background: "linear-gradient(135deg, rgba(108,99,255,0.08) 0%, rgba(255,61,0,0.05) 100%)",
          border: "1px solid rgba(108,99,255,0.2)",
          borderRadius: "16px",
          padding: "20px 28px",
          textDecoration: "none",
          transition: "all 0.2s",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              background: "rgba(108,99,255,0.15)",
              border: "1px solid rgba(108,99,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              flexShrink: 0,
            }}
          >
            📢
          </div>
          <div>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: "#6C63FF",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "3px",
              }}
            >
              Advertise Here
            </div>
            <div style={{ fontSize: "15px", fontWeight: 600, color: "#F0F0F8" }}>
              Reach 50,000+ developers, students & creators monthly
            </div>
            <div style={{ fontSize: "13px", color: "rgba(240,240,248,0.45)", marginTop: "2px" }}>
              Sponsored listings · Newsletter placements · Category sponsorships
            </div>
          </div>
        </div>
        <div
          style={{
            background: "#6C63FF",
            color: "#fff",
            fontSize: "13px",
            fontWeight: 700,
            padding: "10px 20px",
            borderRadius: "10px",
            whiteSpace: "nowrap",
          }}
        >
          Get in Touch →
        </div>
      </a>
    </div>
  );
}