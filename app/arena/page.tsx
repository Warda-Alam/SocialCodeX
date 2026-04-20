"use client";

import { useState } from "react";
import { NavBar } from "../_components/NavBar";
import { DifficultyBadge } from "../_components/StatCard";
import {
  mockUser,
  mockChallenges,
  mockLeaderboard,
  mockProblemDescription,
  defaultCode,
  type Challenge,
  type Difficulty,
} from "../_lib/mockData";

type DiffFilter = "All" | Difficulty;
type TopicFilter = string;

const allTopics = ["All", "Array", "String", "Hash Map", "Sliding Window", "DP", "Linked List", "Graph", "BFS", "DFS", "Stack", "Two Pointers", "Heap"];

export default function ArenaPage() {
  const [diffFilter, setDiffFilter] = useState<DiffFilter>("All");
  const [topicFilter, setTopicFilter] = useState<TopicFilter>("All");
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [code, setCode] = useState(defaultCode);
  const [codeOutput, setCodeOutput] = useState<string | null>(null);

  const filtered = mockChallenges.filter((c) => {
    const diffMatch = diffFilter === "All" || c.difficulty === diffFilter;
    const topicMatch = topicFilter === "All" || c.topics.includes(topicFilter);
    return diffMatch && topicMatch;
  });

  const { easy, medium, hard, total } = mockUser.leetcode;
  const circumference = 2 * Math.PI * 40;

  // Donut segments
  const easyPct = easy / total;
  const medPct = medium / total;
  const hardPct = hard / total;

  const easyDash = circumference * easyPct;
  const medDash = circumference * medPct;
  const hardDash = circumference * hardPct;

  const handleRun = () => {
    setCodeOutput(
      `✅ Test 1 passed: [0, 1]\n✅ Test 2 passed: [1, 2]\n✅ Test 3 passed: [0, 1]\n\n🎉 All test cases passed in 0ms`
    );
  };

  return (
    <>
      <NavBar activePath="/arena" />
      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 24px 64px", display: "flex", flexDirection: "column", gap: 32 }}>
        {/* ── PAGE TITLE ──────────────────────────────────────────────── */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "#E6EDF3" }}>
              ⚔️ Logic Arena
            </h1>
            <span style={{ fontSize: 13, color: "#6E7681" }}>— sharpen your algorithmic edge</span>
          </div>
        </div>

        {/* ── TOP STATS ROW ───────────────────────────────────────────── */}
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "stretch" }}>
          {/* Donut chart card */}
          <div
            className="card"
            style={{
              padding: 28,
              display: "flex",
              alignItems: "center",
              gap: 32,
              flex: "1 1 360px",
            }}
          >
            {/* SVG Donut */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <svg width="110" height="110" viewBox="0 0 110 110">
                <circle cx="55" cy="55" r="40" fill="none" stroke="#21262D" strokeWidth="14" />
                {/* Easy — green */}
                <circle
                  cx="55" cy="55" r="40" fill="none"
                  stroke="#22C55E" strokeWidth="14"
                  strokeDasharray={`${easyDash} ${circumference}`}
                  strokeDashoffset={`${circumference * 0.25}`}
                  strokeLinecap="butt"
                  style={{ transform: "rotate(-90deg)", transformOrigin: "55px 55px", transition: "stroke-dasharray 1s ease" }}
                />
                {/* Medium — amber */}
                <circle
                  cx="55" cy="55" r="40" fill="none"
                  stroke="#F59E0B" strokeWidth="14"
                  strokeDasharray={`${medDash} ${circumference}`}
                  strokeDashoffset={`${circumference * 0.25 - easyDash}`}
                  strokeLinecap="butt"
                  style={{ transform: "rotate(-90deg)", transformOrigin: "55px 55px", transition: "stroke-dasharray 1s ease" }}
                />
                {/* Hard — red */}
                <circle
                  cx="55" cy="55" r="40" fill="none"
                  stroke="#EF4444" strokeWidth="14"
                  strokeDasharray={`${hardDash} ${circumference}`}
                  strokeDashoffset={`${circumference * 0.25 - easyDash - medDash}`}
                  strokeLinecap="butt"
                  style={{ transform: "rotate(-90deg)", transformOrigin: "55px 55px", transition: "stroke-dasharray 1s ease" }}
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: 20, fontWeight: 800, color: "#E6EDF3" }}>{total}</span>
                <span style={{ fontSize: 10, color: "#6E7681" }}>solved</span>
              </div>
            </div>

            {/* Breakdown list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#E6EDF3", marginBottom: 4 }}>
                Problems Solved
              </div>
              {[
                { label: "Easy", count: easy, color: "#22C55E" },
                { label: "Medium", count: medium, color: "#F59E0B" },
                { label: "Hard", count: hard, color: "#EF4444" },
              ].map(({ label, count, color }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: color, display: "inline-block" }} />
                  <span style={{ fontSize: 13, color: "#8B949E", width: 55 }}>{label}</span>
                  <div
                    style={{
                      height: 6,
                      width: 100,
                      background: "#21262D",
                      borderRadius: 999,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${(count / total) * 100}%`,
                        background: color,
                        borderRadius: 999,
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#E6EDF3" }}>{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Streak cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: "1 1 200px" }}>
            <div
              className="card streak-glow"
              style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, flex: 1 }}
            >
              <span style={{ fontSize: 32 }}>🔥</span>
              <div>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#22C55E", lineHeight: 1 }}>
                  {mockUser.stats.streak}
                </div>
                <div style={{ fontSize: 13, color: "#8B949E", marginTop: 4 }}>Day streak</div>
              </div>
            </div>
            <div className="card" style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, flex: 1 }}>
              <span style={{ fontSize: 32 }}>🏆</span>
              <div>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#F59E0B", lineHeight: 1 }}>
                  {mockUser.stats.longestStreak}
                </div>
                <div style={{ fontSize: 13, color: "#8B949E", marginTop: 4 }}>Best streak</div>
              </div>
            </div>
          </div>

          {/* Rank card */}
          <div
            className="card"
            style={{
              padding: "24px 28px",
              flex: "1 1 180px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 40 }}>🥈</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#C9D1D9" }}>#2</div>
            <div style={{ fontSize: 13, color: "#8B949E" }}>Weekly rank</div>
            <div style={{ fontSize: 12, color: "#6E7681", marginTop: 4 }}>39 solved this week</div>
          </div>
        </div>

        {/* ── CHALLENGE LIST / SPLIT VIEW ──────────────────────────────── */}
        <div style={{ display: "flex", gap: 20, alignItems: "flex-start", flexWrap: "wrap" }}>
          {/* Left: challenge list */}
          <section style={{ flex: "1 1 420px", minWidth: 0 }}>
            {/* Filters */}
            <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
              {/* Difficulty filter */}
              <div style={{ display: "flex", gap: 4, background: "#161B22", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: 4 }}>
                {(["All", "Easy", "Medium", "Hard"] as DiffFilter[]).map((d) => (
                  <button
                    key={d}
                    onClick={() => setDiffFilter(d)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 600,
                      border: "none",
                      cursor: "pointer",
                      background: diffFilter === d ? "#7C3AED" : "transparent",
                      color: diffFilter === d ? "#fff" : "#8B949E",
                      transition: "all 0.15s",
                    }}
                  >
                    {d}
                  </button>
                ))}
              </div>

              {/* Topic filter */}
              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                style={{
                  background: "#161B22",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 8,
                  padding: "6px 12px",
                  fontSize: 12,
                  color: "#8B949E",
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                {allTopics.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Challenge table */}
            <div className="card" style={{ overflow: "hidden" }}>
              {/* Table header */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "40px 1fr 90px 60px",
                  gap: 8,
                  padding: "10px 16px",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  fontSize: 11,
                  color: "#6E7681",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                <span>#</span>
                <span>Title</span>
                <span>Difficulty</span>
                <span>Acc%</span>
              </div>

              {/* Rows */}
              {filtered.map((challenge) => (
                <div
                  key={challenge.id}
                  onClick={() => { setSelectedChallenge(challenge); setCodeOutput(null); }}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "40px 1fr 90px 60px",
                    gap: 8,
                    padding: "13px 16px",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                    cursor: "pointer",
                    background: selectedChallenge?.id === challenge.id ? "rgba(124,58,237,0.06)" : "transparent",
                    transition: "background 0.15s",
                    alignItems: "center",
                  }}
                  onMouseEnter={(e) => {
                    if (selectedChallenge?.id !== challenge.id)
                      (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                  }}
                  onMouseLeave={(e) => {
                    if (selectedChallenge?.id !== challenge.id)
                      (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  <span style={{ fontSize: 12, color: "#484F58", fontFamily: "monospace" }}>
                    {challenge.number}
                  </span>

                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 500,
                        color: challenge.solved ? "#22C55E" : "#E6EDF3",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      {challenge.solved && <span style={{ fontSize: 10 }}>✓</span>}
                      {challenge.title}
                    </div>
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 4 }}>
                      {challenge.topics.slice(0, 2).map((t) => (
                        <span key={t} className="tag-pill" style={{ fontSize: 10, padding: "1px 6px" }}>{t}</span>
                      ))}
                    </div>
                  </div>

                  <DifficultyBadge difficulty={challenge.difficulty} />
                  <span style={{ fontSize: 12, color: "#6E7681" }}>{challenge.acceptance}%</span>
                </div>
              ))}
            </div>
          </section>

          {/* Right: problem + code editor */}
          <section style={{ flex: "1.2 1 480px", minWidth: 0 }}>
            {selectedChallenge ? (
              <div className="card" style={{ overflow: "hidden" }}>
                {/* Problem header */}
                <div
                  style={{
                    padding: "16px 20px",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ fontSize: 13, color: "#484F58", fontFamily: "monospace" }}>
                    #{selectedChallenge.number}
                  </span>
                  <h2 style={{ fontSize: 15, fontWeight: 700, color: "#E6EDF3", flex: 1 }}>
                    {selectedChallenge.title}
                  </h2>
                  <DifficultyBadge difficulty={selectedChallenge.difficulty} />
                </div>

                {/* Split panels */}
                <div style={{ display: "flex", height: 560, flexWrap: "wrap" }}>
                  {/* Problem description */}
                  <div
                    style={{
                      flex: "1 1 240px",
                      borderRight: "1px solid rgba(255,255,255,0.08)",
                      padding: 20,
                      overflowY: "auto",
                      fontSize: 13,
                      color: "#C9D1D9",
                      lineHeight: 1.7,
                    }}
                  >
                    <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", wordBreak: "break-word", margin: 0 }}>
                      {mockProblemDescription}
                    </pre>
                  </div>

                  {/* Code editor */}
                  <div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column" }}>
                    {/* Editor toolbar */}
                    <div
                      style={{
                        padding: "8px 14px",
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span style={{ fontSize: 11, color: "#484F58" }}>Python 3</span>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          style={{
                            padding: "4px 10px",
                            fontSize: 12,
                            borderRadius: 5,
                            border: "1px solid rgba(255,255,255,0.1)",
                            background: "transparent",
                            color: "#8B949E",
                            cursor: "pointer",
                          }}
                          onClick={() => setCode(defaultCode)}
                        >
                          Reset
                        </button>
                        <button
                          onClick={handleRun}
                          style={{
                            padding: "4px 12px",
                            fontSize: 12,
                            borderRadius: 5,
                            border: "none",
                            background: "#22C55E",
                            color: "#fff",
                            fontWeight: 600,
                            cursor: "pointer",
                          }}
                        >
                          ▶ Run
                        </button>
                      </div>
                    </div>

                    {/* Textarea */}
                    <textarea
                      className="code-editor"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      spellCheck={false}
                      style={{
                        flex: 1,
                        padding: "16px 14px",
                        width: "100%",
                      }}
                    />

                    {/* Output */}
                    {codeOutput && (
                      <div
                        style={{
                          padding: "12px 14px",
                          borderTop: "1px solid rgba(34,197,94,0.2)",
                          background: "rgba(34,197,94,0.05)",
                          fontFamily: "monospace",
                          fontSize: 12,
                          color: "#22C55E",
                          whiteSpace: "pre",
                          lineHeight: 1.7,
                        }}
                      >
                        {codeOutput}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="card"
                style={{
                  padding: 60,
                  textAlign: "center",
                  color: "#6E7681",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span style={{ fontSize: 48, opacity: 0.4 }}>⚔️</span>
                <p style={{ fontSize: 15, fontWeight: 500, color: "#8B949E" }}>
                  Select a challenge to begin
                </p>
                <p style={{ fontSize: 13 }}>Click any row on the left to open the problem.</p>
              </div>
            )}
          </section>
        </div>

        {/* ── LEADERBOARD ─────────────────────────────────────────────── */}
        <section>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#E6EDF3", marginBottom: 16, letterSpacing: "-0.01em" }}>
            🏅 Weekly Leaderboard
          </h2>
          <div className="card" style={{ overflow: "hidden" }}>
            {/* Header */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "50px 1fr 100px 100px",
                gap: 8,
                padding: "10px 20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                fontSize: 11,
                color: "#6E7681",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              <span>Rank</span>
              <span>Developer</span>
              <span>Solved</span>
              <span>Streak</span>
            </div>

            {mockLeaderboard.map((entry) => (
              <div
                key={entry.rank}
                style={{
                  display: "grid",
                  gridTemplateColumns: "50px 1fr 100px 100px",
                  gap: 8,
                  padding: "14px 20px",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  alignItems: "center",
                  background: entry.username === mockUser.username ? "rgba(124,58,237,0.06)" : "transparent",
                }}
              >
                {/* Rank medal */}
                <span style={{ fontSize: 20, textAlign: "center" }}>
                  {entry.rank === 1 ? "🥇" : entry.rank === 2 ? "🥈" : entry.rank === 3 ? "🥉" : `#${entry.rank}`}
                </span>

                {/* User */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <img src={entry.avatar} alt={entry.username} style={{ width: 32, height: 32, borderRadius: "50%" }} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: entry.username === mockUser.username ? "#A78BFA" : "#E6EDF3" }}>
                      @{entry.username}
                    </div>
                    {entry.username === mockUser.username && (
                      <span style={{ fontSize: 10, color: "#7C3AED" }}>You</span>
                    )}
                  </div>
                </div>

                {/* Solved */}
                <div style={{ fontSize: 14, fontWeight: 700, color: "#22C55E" }}>
                  {entry.solved}
                </div>

                {/* Streak */}
                <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 14, color: "#F59E0B", fontWeight: 600 }}>
                  🔥 {entry.streak}d
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
