"use client";

import { mockContributions } from "../_lib/mockData";

const levelColors = [
  "#161B22",            // 0 - empty
  "#0E4429",            // 1 - low
  "#006D32",            // 2 - mid
  "#26A641",            // 3 - high
  "#39D353",            // 4 - max
];

const levelLabels = ["No contributions", "1–3 contributions", "4–6 contributions", "7–9 contributions", "10+ contributions"];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function ContributionGrid({ totalCommits = 847 }: { totalCommits?: number }) {
  const weeks = 52;
  const days = weeks * 7;
  const contributions = mockContributions.slice(0, days);

  // Build month labels (one per ~4.3 weeks)
  const monthLabels: { label: string; weekIndex: number }[] = [];
  const now = new Date();
  for (let w = 0; w < weeks; w++) {
    const d = new Date(now);
    d.setDate(d.getDate() - (weeks - w) * 7);
    if (d.getDate() <= 7) {
      monthLabels.push({ label: months[d.getMonth()], weekIndex: w });
    }
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#E6EDF3" }}>
            {totalCommits.toLocaleString()} contributions in the last year
          </div>
        </div>
        {/* Legend */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#6E7681" }}>
          <span>Less</span>
          {levelColors.map((color, i) => (
            <span
              key={i}
              title={levelLabels[i]}
              style={{
                width: 11,
                height: 11,
                borderRadius: 2,
                background: color,
                border: "1px solid rgba(255,255,255,0.05)",
                display: "inline-block",
              }}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Grid wrapper */}
      <div style={{ overflowX: "auto", paddingBottom: 4 }}>
        {/* Month row */}
        <div style={{ display: "flex", gap: 3, marginBottom: 4, marginLeft: 0 }}>
          {Array.from({ length: weeks }).map((_, wi) => {
            const monthLabel = monthLabels.find((m) => m.weekIndex === wi);
            return (
              <div key={wi} style={{ width: 12, flexShrink: 0, fontSize: 9, color: "#6E7681" }}>
                {monthLabel?.label ?? ""}
              </div>
            );
          })}
        </div>

        {/* Day grid: columns = weeks, rows = days */}
        <div style={{ display: "flex", gap: 3 }}>
          {Array.from({ length: weeks }).map((_, wi) => (
            <div key={wi} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {Array.from({ length: 7 }).map((_, di) => {
                const idx = wi * 7 + di;
                const level = contributions[idx] ?? 0;
                const count = level === 0 ? 0 : level === 1 ? 2 : level === 2 ? 5 : level === 3 ? 8 : 12;
                return (
                  <span
                    key={di}
                    title={`${count} contribution${count !== 1 ? "s" : ""}`}
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 2,
                      background: levelColors[level],
                      border: "1px solid rgba(255,255,255,0.04)",
                      display: "inline-block",
                      transition: "opacity 0.1s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = "0.75")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = "1")}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
