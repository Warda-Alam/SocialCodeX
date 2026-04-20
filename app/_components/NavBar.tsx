"use client";

import Link from "next/link";
import { useState } from "react";
import { mockUser } from "../_lib/mockData";

const navLinks = [
  { href: "/feed", label: "Feed", icon: HomeIcon },
  { href: "/showcase/alex_dev", label: "Showcase", icon: CodeIcon },
  { href: "/arena", label: "Arena", icon: SwordIcon },
  { href: "/profile/alex_dev", label: "Profile", icon: UserIcon },
];

export function NavBar({ activePath }: { activePath?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      style={{
        background: "rgba(13,17,23,0.92)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 8,
              background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 4.5L8 2L13 4.5V8C13 11 8 14 8 14C8 14 3 11 3 8V4.5Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M6 8L7.5 9.5L10.5 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span style={{ fontWeight: 700, fontSize: 17, color: "#E6EDF3", letterSpacing: "-0.02em" }}>
            Social<span style={{ color: "#A78BFA" }}>CodeX</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, flex: 1, justifyContent: "center" }}>
          {navLinks.map(({ href, label, icon: Icon }) => {
            const isActive = activePath === href;
            return (
              <Link
                key={href}
                href={href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 12px",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 500,
                  textDecoration: "none",
                  color: isActive ? "#A78BFA" : "#8B949E",
                  background: isActive ? "rgba(124,58,237,0.1)" : "transparent",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.color = "#E6EDF3";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.color = "#8B949E";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }
                }}
              >
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </div>

        {/* Right: search + avatar */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          {/* Search */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 6,
              padding: "5px 10px",
              cursor: "pointer",
            }}
          >
            <SearchIcon size={14} color="#6E7681" />
            <span style={{ fontSize: 13, color: "#6E7681" }}>Search...</span>
            <span
              style={{
                fontSize: 11,
                color: "#484F58",
                background: "rgba(255,255,255,0.06)",
                padding: "1px 5px",
                borderRadius: 4,
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              ⌘K
            </span>
          </div>

          {/* Notification */}
          <button
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "#8B949E",
              padding: 4,
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              position: "relative",
            }}
          >
            <BellIcon size={18} />
            <span
              style={{
                position: "absolute",
                top: 2,
                right: 2,
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#7C3AED",
                border: "1.5px solid #0D1117",
              }}
            />
          </button>

          {/* Avatar */}
          <Link href="/profile/alex_dev">
            <img
              src={mockUser.avatar}
              alt={mockUser.name}
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                border: "2px solid rgba(124,58,237,0.4)",
                cursor: "pointer",
              }}
            />
          </Link>
        </div>
      </div>
    </nav>
  );
}

// ─── Icon components ──────────────────────────────────────────────────────────
function HomeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M1.5 6.5L8 1.5L14.5 6.5V14H10V10H6V14H1.5V6.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
function CodeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M5.5 3L2 8L5.5 13M10.5 3L14 8L10.5 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function SwordIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M13 2L9 6L9.5 9.5L12 10L13 2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M9 7L3 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M4.5 10.5L2.5 12.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M5.5 13.5L3.5 11.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function UserIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="5.5" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 14C2 11.2 4.7 9 8 9C11.3 9 14 11.2 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function SearchIcon({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="4.5" stroke={color} strokeWidth="1.5" />
      <path d="M10.5 10.5L13.5 13.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function BellIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M8 1.5C5.5 1.5 4 3.5 4 6C4 9.5 2.5 11 2.5 11H13.5C13.5 11 12 9.5 12 6C12 3.5 10.5 1.5 8 1.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M6.5 11C6.5 11.8 7.2 12.5 8 12.5C8.8 12.5 9.5 11.8 9.5 11" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
