"use client";

import { NavBar } from "../../_components/NavBar";
import { ContributionGrid } from "../../_components/ContributionGrid";
import { RepoCard } from "../../_components/RepoCard";
import { StatCard } from "../../_components/StatCard";
import { mockUser, mockRepos, mockActivity } from "../../_lib/mockData";

export default function ShowcasePage() {
  const pinnedRepos = mockRepos.filter((r) => r.pinned);

  return (
    <>
      <NavBar activePath="/showcase/alex_dev" />
      <main
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "36px 24px 64px",
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        {/* ── PROFILE HEADER ──────────────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <img
            src={mockUser.avatar}
            alt={mockUser.name}
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              border: "2px solid rgba(124,58,237,0.4)",
            }}
          />
          <div>
            <h1
              style={{
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              {mockUser.name}
            </h1>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 4,
                flexWrap: "wrap",
              }}
            >
              <span style={{ fontSize: 14, color: "#8B949E" }}>
                @{mockUser.username}
              </span>
              <span style={{ color: "#30363D" }}>·</span>
              <span style={{ fontSize: 13, color: "#8B949E" }}>
                {mockUser.location}
              </span>
              {mockUser.openToWork && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "2px 10px",
                    borderRadius: 9999,
                    fontSize: 12,
                    fontWeight: 600,
                    background: "rgba(34,197,94,0.1)",
                    color: "#22C55E",
                    border: "1px solid rgba(34,197,94,0.25)",
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#22C55E",
                      display: "inline-block",
                    }}
                  />
                  Open to work
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── CONTRIBUTION HEATMAP ────────────────────────────────────── */}
        <section className="card" style={{ padding: 28 }}>
          <ContributionGrid totalCommits={mockUser.stats.commits} />
        </section>

        {/* ── CONTRIBUTION STATS ──────────────────────────────────────── */}
        <section>
          <h2
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: "#E6EDF3",
              marginBottom: 16,
              letterSpacing: "-0.01em",
            }}
          >
            Contribution Stats
          </h2>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <StatCard
              label="Total Commits"
              value={mockUser.stats.commits}
              accent="purple"
              icon={<CommitIcon />}
              sub="Last 12 months"
            />
            <StatCard
              label="PRs Merged"
              value={mockUser.stats.prs}
              accent="green"
              icon={<PrIcon />}
              sub="All time"
            />
            <StatCard
              label="Issues Closed"
              value={mockUser.stats.issues}
              accent="amber"
              icon={<IssueIcon />}
              sub="All time"
            />
            <StatCard
              label="Stars Earned"
              value={mockUser.stats.starsEarned}
              accent="blue"
              icon={<StarIcon />}
              sub="Across all repos"
            />
          </div>
        </section>

        {/* ── PINNED REPOS ────────────────────────────────────────────── */}
        <section>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <h2
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: "#E6EDF3",
                letterSpacing: "-0.01em",
              }}
            >
              Pinned Repositories
            </h2>
            <a
              href="#"
              style={{ fontSize: 13, color: "#8B949E", textDecoration: "none" }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#A78BFA")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#8B949E")
              }
            >
              View all {mockRepos.length} repos →
            </a>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 16,
            }}
          >
            {pinnedRepos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        </section>

        {/* ── RECENT ACTIVITY ─────────────────────────────────────────── */}
        <section>
          <h2
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: "#E6EDF3",
              marginBottom: 16,
              letterSpacing: "-0.01em",
            }}
          >
            Recent Activity
          </h2>
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            {mockActivity.map((act, i) => (
              <div
                key={act.id}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                  padding: "16px 20px",
                  borderBottom:
                    i < mockActivity.length - 1
                      ? "1px solid rgba(255,255,255,0.06)"
                      : "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "rgba(255,255,255,0.02)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "transparent")
                }
              >
                {/* Activity type icon */}
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    ...activityStyle(act.type),
                  }}
                >
                  {activityIcon(act.type)}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{ fontSize: 14, color: "#E6EDF3", lineHeight: 1.4 }}
                  >
                    {act.message}
                  </div>
                  <div style={{ fontSize: 12, color: "#6E7681", marginTop: 3 }}>
                    {act.repo} · {act.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function activityStyle(type: string) {
  switch (type) {
    case "commit":
      return { background: "rgba(124,58,237,0.12)", color: "#A78BFA" };
    case "pr":
      return { background: "rgba(34,197,94,0.12)", color: "#22C55E" };
    case "star":
      return { background: "rgba(245,158,11,0.12)", color: "#F59E0B" };
    case "issue":
      return { background: "rgba(239,68,68,0.1)", color: "#EF4444" };
    default:
      return { background: "rgba(255,255,255,0.06)", color: "#8B949E" };
  }
}

function activityIcon(type: string) {
  switch (type) {
    case "commit":
      return <span style={{ fontSize: 15 }}>⚡</span>;
    case "pr":
      return <span style={{ fontSize: 15 }}>🔀</span>;
    case "star":
      return <span style={{ fontSize: 15 }}>⭐</span>;
    case "issue":
      return <span style={{ fontSize: 15 }}>✓</span>;
    default:
      return <span style={{ fontSize: 15 }}>📌</span>;
  }
}

function CommitIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="8" cy="8" r="3" />
      <line x1="8" y1="1" x2="8" y2="5" strokeLinecap="round" />
      <line x1="8" y1="11" x2="8" y2="15" strokeLinecap="round" />
    </svg>
  );
}
function PrIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="4" cy="4" r="2" />
      <circle cx="12" cy="4" r="2" />
      <circle cx="4" cy="12" r="2" />
      <path d="M4 6V10" strokeLinecap="round" />
      <path d="M12 6C12 9 8 10 4 10" strokeLinecap="round" />
    </svg>
  );
}
function IssueIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="8" cy="8" r="6.5" />
      <path
        d="M5.5 8.5L7 10L10.5 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function StarIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M8 1L9.8 5.5H14.5L10.6 8.5L12.2 13L8 10.2L3.8 13L5.4 8.5L1.5 5.5H6.2L8 1Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}
