"use client";

type StatCardProps = {
  label: string;
  value: number | string;
  icon?: React.ReactNode;
  sub?: string;
  accent?: "purple" | "green" | "amber" | "blue" | "default";
};

const accentMap = {
  purple: { color: "#A78BFA", bg: "rgba(124,58,237,0.1)" },
  green: { color: "#22C55E", bg: "rgba(34,197,94,0.1)" },
  amber: { color: "#F59E0B", bg: "rgba(245,158,11,0.1)" },
  blue: { color: "#3B82F6", bg: "rgba(59,130,246,0.1)" },
  default: { color: "#E6EDF3", bg: "rgba(255,255,255,0.04)" },
};

export function StatCard({ label, value, icon, sub, accent = "default" }: StatCardProps) {
  const { color, bg } = accentMap[accent];

  return (
    <div
      className="card"
      style={{
        padding: "18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        flex: 1,
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 12, color: "#6E7681", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>
          {label}
        </span>
        {icon && (
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              background: bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color,
            }}
          >
            {icon}
          </div>
        )}
      </div>

      <div
        style={{
          fontWeight: 700,
          fontSize: 26,
          color,
          letterSpacing: "-0.02em",
          lineHeight: 1,
        }}
      >
        {typeof value === "number" ? value.toLocaleString() : value}
      </div>

      {sub && (
        <div style={{ fontSize: 12, color: "#6E7681" }}>{sub}</div>
      )}
    </div>
  );
}

// ─── Skill Badge ──────────────────────────────────────────────────────────────
type SkillBadgeProps = {
  skill: string;
  size?: "sm" | "md";
};

export function SkillBadge({ skill, size = "md" }: SkillBadgeProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        borderRadius: 9999,
        padding: size === "sm" ? "2px 8px" : "4px 12px",
        fontSize: size === "sm" ? 11 : 13,
        fontWeight: 500,
        background: "rgba(124,58,237,0.1)",
        color: "#A78BFA",
        border: "1px solid rgba(124,58,237,0.2)",
        transition: "background 0.15s, border-color 0.15s",
        cursor: "default",
        lineHeight: 1.5,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background = "rgba(124,58,237,0.18)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.35)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background = "rgba(124,58,237,0.1)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.2)";
      }}
    >
      {skill}
    </span>
  );
}

// ─── Difficulty Badge ─────────────────────────────────────────────────────────
type DifficultyBadgeProps = {
  difficulty: "Easy" | "Medium" | "Hard";
};

const difficultyStyles: Record<string, { color: string; bg: string }> = {
  Easy: { color: "#22C55E", bg: "rgba(34,197,94,0.12)" },
  Medium: { color: "#F59E0B", bg: "rgba(245,158,11,0.12)" },
  Hard: { color: "#EF4444", bg: "rgba(239,68,68,0.12)" },
};

export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  const style = difficultyStyles[difficulty] ?? difficultyStyles.Easy;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        borderRadius: 6,
        padding: "2px 8px",
        fontSize: 12,
        fontWeight: 600,
        background: style.bg,
        color: style.color,
        lineHeight: "18px",
        whiteSpace: "nowrap",
      }}
    >
      {difficulty}
    </span>
  );
}
