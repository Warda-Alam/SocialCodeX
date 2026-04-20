"use client";

import Link from "next/link";
import { mockUser } from "../_lib/mockData";

export function UserSidebar() {
  return (
    <aside
      style={{
        width: 240,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      {/* Profile card */}
      <div className="card" style={{ padding: 20 }}>
        {/* Avatar + name */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div style={{ position: "relative" }}>
            <img
              src={mockUser.avatar}
              alt={mockUser.name}
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                border: "2px solid rgba(124,58,237,0.5)",
              }}
            />
            {mockUser.openToWork && (
              <span
                style={{
                  position: "absolute",
                  bottom: 2,
                  right: 2,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: "#22C55E",
                  border: "2px solid #161B22",
                }}
                title="Open to work"
              />
            )}
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: "#E6EDF3" }}>{mockUser.name}</div>
            <div style={{ fontSize: 13, color: "#8B949E", marginTop: 2 }}>@{mockUser.username}</div>
          </div>
        </div>

        {/* Bio */}
        <p style={{ fontSize: 12, color: "#8B949E", lineHeight: 1.6, marginBottom: 14 }}>
          {mockUser.bio}
        </p>

        {/* GitHub handle */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <GithubIcon size={13} />
          <span style={{ fontSize: 12, color: "#8B949E" }}>{mockUser.githubHandle}</span>
        </div>

        {/* Location */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
          <PinIcon size={13} />
          <span style={{ fontSize: 12, color: "#8B949E" }}>{mockUser.location}</span>
        </div>

        {/* Streak badge */}
        <div
          className="streak-glow"
          style={{
            background: "rgba(34,197,94,0.1)",
            border: "1px solid rgba(34,197,94,0.25)",
            borderRadius: 8,
            padding: "10px 12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 18 }}>🔥</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, color: "#22C55E" }}>
                {mockUser.stats.streak} days
              </div>
              <div style={{ fontSize: 11, color: "rgba(34,197,94,0.7)" }}>Current streak</div>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "#8B949E" }}>Best</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#E6EDF3" }}>
              {mockUser.stats.longestStreak}d
            </div>
          </div>
        </div>

        {/* Quick stats grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { label: "Repos", value: mockUser.stats.repos },
            { label: "Solved", value: mockUser.stats.problemsSolved },
            { label: "Followers", value: mockUser.stats.followers },
            { label: "Stars", value: mockUser.stats.starsEarned },
          ].map(({ label, value }) => (
            <div
              key={label}
              style={{
                background: "rgba(255,255,255,0.03)",
                borderRadius: 6,
                padding: "8px 10px",
                textAlign: "center",
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 16, color: "#E6EDF3" }}>
                {value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value}
              </div>
              <div style={{ fontSize: 11, color: "#6E7681" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills card */}
      <div className="card" style={{ padding: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#6E7681", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>
          Skills
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {mockUser.skills.map((skill) => (
            <span key={skill} className="badge" style={{ background: "rgba(124,58,237,0.1)", color: "#A78BFA", border: "1px solid rgba(124,58,237,0.2)", fontSize: 11 }}>
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* View profile link */}
      <Link
        href="/profile/alex_dev"
        style={{
          display: "block",
          textAlign: "center",
          padding: "10px 16px",
          border: "1px solid rgba(124,58,237,0.3)",
          borderRadius: 8,
          color: "#A78BFA",
          fontSize: 13,
          fontWeight: 500,
          textDecoration: "none",
          background: "rgba(124,58,237,0.06)",
          transition: "all 0.15s",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.background = "rgba(124,58,237,0.12)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.background = "rgba(124,58,237,0.06)";
        }}
      >
        View full profile →
      </Link>
    </aside>
  );
}

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="#8B949E">
      <path d="M8 1C4.13 1 1 4.13 1 8c0 3.09 2.01 5.72 4.79 6.65.35.06.48-.15.48-.34v-1.18c-1.95.42-2.36-.94-2.36-.94-.32-.81-.78-1.03-.78-1.03-.64-.43.05-.42.05-.42.7.05 1.07.72 1.07.72.63 1.07 1.64.76 2.04.58.06-.45.24-.76.44-.94-1.56-.18-3.2-.78-3.2-3.47 0-.77.27-1.39.72-1.88-.07-.18-.31-.89.07-1.86 0 0 .59-.19 1.92.72A6.67 6.67 0 018 4.92c.59 0 1.19.08 1.75.23 1.33-.9 1.92-.72 1.92-.72.38.97.14 1.68.07 1.86.45.49.72 1.11.72 1.88 0 2.7-1.64 3.29-3.2 3.47.25.22.48.65.48 1.31v1.94c0 .19.13.4.48.34A6.995 6.995 0 0015 8C15 4.13 11.87 1 8 1z" />
    </svg>
  );
}

function PinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="#8B949E" strokeWidth="1.4">
      <path d="M8 1.5C5.79 1.5 4 3.29 4 5.5C4 8.5 8 13.5 8 13.5C8 13.5 12 8.5 12 5.5C12 3.29 10.21 1.5 8 1.5Z" strokeLinejoin="round" />
      <circle cx="8" cy="5.5" r="1.5" />
    </svg>
  );
}
