"use client";

import { useState } from "react";
import { FeedItem } from "../_lib/mockData";

type FeedCardProps = {
  item: FeedItem;
};

const sourceColors: Record<string, { bg: string; color: string }> = {
  DEV: { bg: "rgba(255,255,255,0.08)", color: "#E6EDF3" },
  HN: { bg: "rgba(245,158,11,0.15)", color: "#F59E0B" },
  POST: { bg: "rgba(124,58,237,0.15)", color: "#A78BFA" },
};

export function FeedCard({ item }: FeedCardProps) {
  const [liked, setLiked] = useState(item.liked ?? false);
  const [likeCount, setLikeCount] = useState(item.likes);
  const [bookmarked, setBookmarked] = useState(item.bookmarked ?? false);

  const handleLike = () => {
    setLiked((prev) => {
      const next = !prev;
      setLikeCount((c) => (next ? c + 1 : c - 1));
      return next;
    });
  };

  const src = sourceColors[item.sourceLabel] ?? sourceColors.DEV;

  return (
    <article
      className="card"
      style={{
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        cursor: "default",
      }}
    >
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0 }}>
          {/* Author avatar or source icon */}
          {item.type === "user" && item.authorAvatar ? (
            <img
              src={item.authorAvatar}
              alt={item.author}
              style={{ width: 36, height: 36, borderRadius: "50%", flexShrink: 0 }}
            />
          ) : (
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: src.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: 12,
                fontWeight: 700,
                color: src.color,
              }}
            >
              {item.sourceLabel}
            </div>
          )}

          <div style={{ minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              {item.type === "user" ? (
                <span style={{ fontWeight: 600, fontSize: 13, color: "#E6EDF3" }}>
                  {item.author}
                </span>
              ) : (
                <span style={{ fontWeight: 600, fontSize: 13, color: "#E6EDF3" }}>
                  {item.source}
                </span>
              )}
              {item.type === "user" && (
                <span style={{ fontSize: 12, color: "#6E7681" }}>@{item.authorHandle}</span>
              )}
              <span
                className="badge"
                style={{
                  background: src.bg,
                  color: src.color,
                  fontSize: 10,
                  padding: "1px 6px",
                  lineHeight: "18px",
                }}
              >
                {item.sourceLabel}
              </span>
            </div>
            <div style={{ fontSize: 12, color: "#6E7681", marginTop: 1 }}>{item.time}</div>
          </div>
        </div>
      </div>

      {/* Title */}
      <h3
        style={{
          fontWeight: 600,
          fontSize: 15,
          color: "#E6EDF3",
          lineHeight: 1.45,
          cursor: "pointer",
        }}
        onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#A78BFA")}
        onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#E6EDF3")}
      >
        {item.title}
      </h3>

      {/* Summary */}
      {item.summary && (
        <p style={{ fontSize: 13, color: "#8B949E", lineHeight: 1.6, margin: 0 }}>
          {item.summary}
        </p>
      )}

      {/* Tags */}
      {item.tags.length > 0 && (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {item.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          marginTop: 4,
          paddingTop: 12,
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Like */}
        <button
          onClick={handleLike}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: liked ? "#EF4444" : "#6E7681",
            fontSize: 13,
            fontWeight: 500,
            padding: 0,
            transition: "color 0.15s",
          }}
          aria-label="Like"
        >
          <HeartIcon filled={liked} size={15} />
          {likeCount.toLocaleString()}
        </button>

        {/* Bookmark */}
        <button
          onClick={() => setBookmarked((b) => !b)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: bookmarked ? "#A78BFA" : "#6E7681",
            fontSize: 13,
            padding: 0,
            transition: "color 0.15s",
          }}
          aria-label="Bookmark"
        >
          <BookmarkIcon filled={bookmarked} size={15} />
          {bookmarked ? "Saved" : "Save"}
        </button>

        {/* Share */}
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "#6E7681",
            fontSize: 13,
            padding: 0,
            marginLeft: "auto",
          }}
          aria-label="Share"
        >
          <ShareIcon size={14} />
          Share
        </button>
      </div>
    </article>
  );
}

// ─── Icons ────────────────────────────────────────────────────────────────────
function HeartIcon({ size = 16, filled = false }: { size?: number; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill={filled ? "#EF4444" : "none"} stroke={filled ? "#EF4444" : "currentColor"} strokeWidth="1.5">
      <path d="M8 13.5C8 13.5 1.5 9.5 1.5 5.5C1.5 3.5 3 2 4.75 2C6 2 7 2.75 8 4C9 2.75 10 2 11.25 2C13 2 14.5 3.5 14.5 5.5C14.5 9.5 8 13.5 8 13.5Z" strokeLinejoin="round" />
    </svg>
  );
}
function BookmarkIcon({ size = 16, filled = false }: { size?: number; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill={filled ? "#A78BFA" : "none"} stroke={filled ? "#A78BFA" : "currentColor"} strokeWidth="1.5">
      <path d="M3.5 2H12.5V14L8 11L3.5 14V2Z" strokeLinejoin="round" />
    </svg>
  );
}
function ShareIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12.5" cy="3.5" r="1.5" />
      <circle cx="3.5" cy="8" r="1.5" />
      <circle cx="12.5" cy="12.5" r="1.5" />
      <path d="M5 7L11 4M5 9L11 11.5" strokeLinecap="round" />
    </svg>
  );
}
