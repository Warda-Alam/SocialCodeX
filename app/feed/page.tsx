"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { NavBar } from "../_components/NavBar";
import { UserSidebar } from "../_components/UserSidebar";
import { FeedCard } from "../_components/FeedCard";
import {
  mockFeed,
  mockTrending,
  mockSuggestedDevs,
  FeedItem,
} from "../_lib/mockData";

type FilterType = "all" | "devto" | "hackernews" | "user";

export default function FeedPage() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [suggestedDevs, setSuggestedDevs] = useState(mockSuggestedDevs);

  const filtered: FeedItem[] =
    filter === "all" ? mockFeed : mockFeed.filter((i) => i.type === filter);

  const toggleFollow = (id: string) => {
    setSuggestedDevs((devs) =>
      devs.map((d) => (d.id === id ? { ...d, following: !d.following } : d)),
    );
  };

  return (
    <>
      <NavBar activePath="/feed" />
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "32px 24px",
          display: "flex",
          gap: 28,
          alignItems: "flex-start",
        }}
      >
        {/* ── LEFT SIDEBAR ────────────────────────────────────────────── */}
        <UserSidebar />

        {/* ── MAIN FEED ───────────────────────────────────────────────── */}
        <main
          style={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Feed header + filter tabs */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <h1
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#E6EDF3",
                letterSpacing: "-0.02em",
              }}
            >
              Your Feed
            </h1>

            {/* Filter tabs */}
            <div
              style={{
                display: "flex",
                gap: 4,
                background: "#161B22",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 8,
                padding: 4,
              }}
            >
              {(
                [
                  { key: "all", label: "All" },
                  { key: "devto", label: "DEV.to" },
                  { key: "hackernews", label: "HN" },
                  { key: "user", label: "Following" },
                ] as { key: FilterType; label: string }[]
              ).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  style={{
                    padding: "5px 12px",
                    borderRadius: 6,
                    fontSize: 13,
                    fontWeight: 500,
                    border: "none",
                    cursor: "pointer",
                    background: filter === key ? "#7C3AED" : "transparent",
                    color: filter === key ? "#fff" : "#8B949E",
                    transition: "all 0.15s",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Feed cards */}
          {filtered.map((item) => (
            <FeedCard key={item.id} item={item} />
          ))}

          {/* Load more */}
          <button
            style={{
              width: "100%",
              padding: "13px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8,
              color: "#8B949E",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              transition: "color 0.15s, border-color 0.15s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#E6EDF3";
              (e.currentTarget as HTMLElement).style.borderColor =
                "rgba(255,255,255,0.16)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#8B949E";
              (e.currentTarget as HTMLElement).style.borderColor =
                "rgba(255,255,255,0.08)";
            }}
          >
            Load more posts
          </button>
        </main>

        {/* ── RIGHT SIDEBAR ───────────────────────────────────────────── */}
        <aside
          style={{
            width: 260,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Trending topics */}
          <div className="card" style={{ padding: 20 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#6E7681",
                marginBottom: 14,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Trending Topics
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {mockTrending.map(({ tag, posts }, i) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <span
                      style={{
                        fontSize: 11,
                        color: "#484F58",
                        fontWeight: 600,
                        width: 16,
                        textAlign: "right",
                      }}
                    >
                      {i + 1}
                    </span>
                    <span
                      style={{
                        fontSize: 14,
                        color: "#E6EDF3",
                        fontWeight: 500,
                      }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.color = "#A78BFA")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.color = "#E6EDF3")
                      }
                    >
                      #{tag}
                    </span>
                  </div>
                  <span style={{ fontSize: 12, color: "#484F58" }}>
                    {posts >= 1000 ? `${(posts / 1000).toFixed(1)}k` : posts}{" "}
                    posts
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested developers */}
          <div className="card" style={{ padding: 20 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#6E7681",
                marginBottom: 14,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Who to Follow
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {suggestedDevs.map((dev) => (
                <div
                  key={dev.id}
                  style={{ display: "flex", alignItems: "center", gap: 10 }}
                >
                  <img
                    src={dev.avatar}
                    alt={dev.name}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#E6EDF3",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {dev.name}
                    </div>
                    <div style={{ fontSize: 12, color: "#6E7681" }}>
                      {dev.bio}
                    </div>
                  </div>
                  <button
                    onClick={() => toggleFollow(dev.id)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 600,
                      border: dev.following
                        ? "1px solid rgba(255,255,255,0.1)"
                        : "1px solid transparent",
                      cursor: "pointer",
                      background: dev.following ? "transparent" : "#7C3AED",
                      color: dev.following ? "#8B949E" : "#fff",
                      transition: "all 0.15s",
                      flexShrink: 0,
                    }}
                  >
                    {dev.following ? "Following" : "Follow"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div style={{ fontSize: 12, color: "#484F58", lineHeight: 1.8 }}>
            <span>Privacy · Terms · About · Help</span>
            <br />
            <span>© 2026 SocialCodeX</span>
          </div>
        </aside>
      </div>
    </>
  );
}
