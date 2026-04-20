"use client";

type FeatureCardProps = {
  icon: string;
  accent: string;
  accentBg: string;
  title: string;
  desc: string;
  bullets: string[];
};

export default function FeatureCard({
  icon,
  accent,
  accentBg,
  title,
  desc,
  bullets,
}: FeatureCardProps) {
  return (
    <div
      style={{
        background: "#161B22",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 12,
        padding: 28,
        transition: "border-color 0.2s, transform 0.2s",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = `${accent}44`;
        (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor =
          "rgba(255,255,255,0.08)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 12,
          background: accentBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
          marginBottom: 18,
          border: `1px solid ${accent}33`,
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          fontWeight: 700,
          fontSize: 18,
          marginBottom: 10,
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: 14,
          color: "#8B949E",
          lineHeight: 1.65,
          marginBottom: 18,
        }}
      >
        {desc}
      </p>
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {bullets.map((b) => (
          <li
            key={b}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              color: "#6E7681",
            }}
          >
            <span style={{ color: accent, fontSize: 16 }}>✓</span> {b}
          </li>
        ))}
      </ul>
    </div>
  );
}
