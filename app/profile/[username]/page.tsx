"use client";

import { useState } from "react";
import { NavBar } from "../../_components/NavBar";
import { SkillBadge } from "../../_components/StatCard";
import { RepoCard } from "../../_components/RepoCard";
import { mockUser, mockRepos, mockActivity } from "../../_lib/mockData";

type Tab = "posts" | "projects" | "activity";

const mockPosts = [
  { id: "p1", title: "My journey from bootcamp to full-stack developer — 18 months in", likes: 234, comments: 47, time: "3 days ago" },
  { id: "p2", title: "Why I switched from Webpack to Vite and never looked back", likes: 189, comments: 31, time: "1 week ago" },
  { id: "p3", title: "Building a type-safe API with tRPC from scratch", likes: 312, comments: 58, time: "2 weeks ago" },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");
  const [following, setFollowing] = useState(false);

  return (
    <>
      <NavBar activePath="/profile/alex_dev" />
      <main style={{ background: "#0D1117", minHeight: "calc(100vh - 60px)" }}>
        {/* ── COVER BANNER ──────────────────────────────────────────────── */}
        <div
          style={{
            height: 180,
            background: "linear-gradient(135deg, #1a0a3c 0%, #0f1f3d 40%, #0D1117 100%)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Grid pattern */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `
                linear-gradient(rgba(124,58,237,0.07) 1px, transparent 1px),
                linear-gradient(90deg, rgba(124,58,237,0.07) 1px, transparent 1px)
              `,
              backgroundSize: "32px 32px",
            }}
          />
          {/* Glow orbs */}
          <div style={{ position: "absolute", top: -40, left: "20%", width: 200, height: 200, borderRadius: "50%", background: "rgba(124,58,237,0.12)", filter: "blur(60px)" }} />
          <div style={{ position: "absolute", top: -20, right: "15%", width: 150, height: 150, borderRadius: "50%", background: "rgba(59,130,246,0.1)", filter: "blur(50px)" }} />
        </div>

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
          {/* ── AVATAR + ACTIONS ──────────────────────────────────────── */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginTop: -44,
              marginBottom: 24,
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div style={{ position: "relative" }}>
              <img
                src={mockUser.avatar}
                alt={mockUser.name}
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: "50%",
                  border: "4px solid #0D1117",
                  position: "relative",
                  zIndex: 1,
                }}
              />
              {mockUser.openToWork && (
                <div
                  style={{
                    position: "absolute",
                    bottom: 6,
                    right: 6,
                    zIndex: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    background: "#22C55E",
                    color: "#fff",
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "2px 6px",
                    borderRadius: 9999,
                    border: "2px solid #0D1117",
                  }}
                >
                  OPEN
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div style={{ display: "flex", gap: 10, paddingBottom: 0, marginTop: 48 }}>
              <button
                onClick={() => setFollowing((f) => !f)}
                style={{
                  padding: "8px 20px",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 600,
                  border: following ? "1px solid rgba(255,255,255,0.1)" : "none",
                  cursor: "pointer",
                  background: following ? "transparent" : "#7C3AED",
                  color: following ? "#8B949E" : "#fff",
                  transition: "all 0.15s",
                }}
              >
                {following ? "Following ✓" : "Follow"}
              </button>
              <button
                style={{
                  padding: "8px 16px",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 500,
                  border: "1px solid rgba(255,255,255,0.1)",
                  cursor: "pointer",
                  background: "transparent",
                  color: "#8B949E",
                }}
              >
                Message
              </button>
            </div>
          </div>

          {/* ── NAME + BIO ────────────────────────────────────────────── */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 6 }}>
              <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.025em", color: "#E6EDF3" }}>
                {mockUser.name}
              </h1>
              {mockUser.openToWork && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "3px 10px",
                    borderRadius: 9999,
                    fontSize: 12,
                    fontWeight: 600,
                    background: "rgba(34,197,94,0.1)",
                    color: "#22C55E",
                    border: "1px solid rgba(34,197,94,0.25)",
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", display: "inline-block" }} />
                  Open to work
                </span>
              )}
            </div>

            <div style={{ fontSize: 14, color: "#8B949E", marginBottom: 10 }}>
              @{mockUser.username} · {mockUser.location}
            </div>

            <p style={{ fontSize: 15, color: "#C9D1D9", lineHeight: 1.65, maxWidth: 600, marginBottom: 16 }}>
              {mockUser.bio}
            </p>

            {/* Skills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {mockUser.skills.map((skill) => (
                <SkillBadge key={skill} skill={skill} />
              ))}
            </div>
          </div>

          {/* ── STATS ROW ─────────────────────────────────────────────── */}
          <div
            style={{
              display: "flex",
              gap: 0,
              background: "#161B22",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8,
              overflow: "hidden",
              marginBottom: 32,
              flexWrap: "wrap",
            }}
          >
            {[
              { label: "GitHub Repos", value: mockUser.stats.repos, icon: "📦" },
              { label: "LeetCode Solved", value: mockUser.stats.problemsSolved, icon: "🧠" },
              { label: "Followers", value: mockUser.stats.followers, icon: "👥" },
              { label: "Following", value: mockUser.stats.following, icon: "➕" },
            ].map(({ label, value, icon }, i, arr) => (
              <div
                key={label}
                style={{
                  flex: "1 1 140px",
                  padding: "18px 20px",
                  textAlign: "center",
                  borderRight: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 6 }}>{icon}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#E6EDF3", letterSpacing: "-0.02em" }}>
                  {value.toLocaleString()}
                </div>
                <div style={{ fontSize: 12, color: "#6E7681", marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* ── TABS ──────────────────────────────────────────────────── */}
          <div
            style={{
              display: "flex",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              marginBottom: 28,
              gap: 0,
            }}
          >
            {(["posts", "projects", "activity"] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "10px 20px",
                  fontSize: 14,
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  background: "transparent",
                  color: activeTab === tab ? "#A78BFA" : "#8B949E",
                  borderBottom: activeTab === tab ? "2px solid #7C3AED" : "2px solid transparent",
                  transition: "color 0.15s",
                  textTransform: "capitalize",
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* ── TAB CONTENT ───────────────────────────────────────────── */}
          <div style={{ paddingBottom: 64 }}>
            {activeTab === "posts" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {mockPosts.map((post) => (
                  <div
                    key={post.id}
                    className="card"
                    style={{ padding: 20, cursor: "pointer" }}
                  >
                    <h3
                      style={{ fontSize: 16, fontWeight: 600, color: "#E6EDF3", marginBottom: 12, lineHeight: 1.4 }}
                      onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#A78BFA")}
                      onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#E6EDF3")}
                    >
                      {post.title}
                    </h3>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 13, color: "#6E7681" }}>
                      <span>❤️ {post.likes}</span>
                      <span>💬 {post.comments}</span>
                      <span style={{ marginLeft: "auto" }}>{post.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "projects" && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                  gap: 16,
                }}
              >
                {mockRepos.map((repo) => (
                  <RepoCard key={repo.id} repo={repo} />
                ))}
              </div>
            )}

            {activeTab === "activity" && (
              <div className="card" style={{ padding: 0, overflow: "hidden" }}>
                {mockActivity.map((act, i) => (
                  <div
                    key={act.id}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 16,
                      padding: "16px 20px",
                      borderBottom: i < mockActivity.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                    }}
                  >
                    <div style={{ fontSize: 18, width: 28, textAlign: "center", flexShrink: 0 }}>
                      {act.type === "commit" ? "⚡" : act.type === "pr" ? "🔀" : act.type === "star" ? "⭐" : "✅"}
                    </div>
                    <div>
                      <div style={{ fontSize: 14, color: "#E6EDF3" }}>{act.message}</div>
                      <div style={{ fontSize: 12, color: "#6E7681", marginTop: 3 }}>
                        {act.repo} · {act.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
