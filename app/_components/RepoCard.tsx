"use client";

import { Repo } from "../_lib/mockData";

type RepoCardProps = {
  repo: Repo;
};

export function RepoCard({ repo }: RepoCardProps) {
  return (
    <div
      className="card"
      style={{
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        height: "100%",
      }}
    >
      {/* Name + pinned */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          <RepoIcon size={15} />
          <a
            href="#"
            style={{
              fontWeight: 600,
              fontSize: 14,
              color: "#A78BFA",
              textDecoration: "none",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.textDecoration = "underline")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.textDecoration = "none")}
          >
            {repo.name}
          </a>
        </div>
        {repo.pinned && (
          <span className="badge" style={{ background: "rgba(255,255,255,0.06)", color: "#8B949E", fontSize: 10, padding: "2px 6px", flexShrink: 0 }}>
            Pinned
          </span>
        )}
      </div>

      {/* Description */}
      <p
        style={{
          fontSize: 13,
          color: "#8B949E",
          lineHeight: 1.55,
          flex: 1,
          margin: 0,
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {repo.description}
      </p>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
        {/* Language badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: repo.languageColor,
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          <span style={{ fontSize: 12, color: "#8B949E" }}>{repo.language}</span>
        </div>

        {/* Stars */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#8B949E" }}>
          <StarIcon size={13} />
          <span style={{ fontSize: 12 }}>{repo.stars.toLocaleString()}</span>
        </div>

        {/* Forks */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#8B949E" }}>
          <ForkIcon size={13} />
          <span style={{ fontSize: 12 }}>{repo.forks}</span>
        </div>

        {/* Updated */}
        <span style={{ fontSize: 12, color: "#6E7681", marginLeft: "auto" }}>
          Updated {repo.updatedAt}
        </span>
      </div>
    </div>
  );
}

function RepoIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8z" fill="#8B949E" />
    </svg>
  );
}
function StarIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="#8B949E" strokeWidth="1.4">
      <path d="M8 1L9.8 5.5H14.5L10.6 8.5L12.2 13L8 10.2L3.8 13L5.4 8.5L1.5 5.5H6.2L8 1Z" strokeLinejoin="round" />
    </svg>
  );
}
function ForkIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="#8B949E" strokeWidth="1.4">
      <circle cx="5" cy="3.5" r="1.5" />
      <circle cx="11" cy="3.5" r="1.5" />
      <circle cx="8" cy="12.5" r="1.5" />
      <path d="M5 5V7.5C5 8.6 5.9 9.5 7 9.5H9C10.1 9.5 11 8.6 11 7.5V5" strokeLinecap="round" />
      <line x1="8" y1="9.5" x2="8" y2="11" strokeLinecap="round" />
    </svg>
  );
}
