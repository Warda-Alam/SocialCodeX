"use client";

import Link from "next/link";

function GithubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 16 16" fill="white">
      <path d="M8 1C4.13 1 1 4.13 1 8c0 3.09 2.01 5.72 4.79 6.65.35.06.48-.15.48-.34v-1.18c-1.95.42-2.36-.94-2.36-.94-.32-.81-.78-1.03-.78-1.03-.64-.43.05-.42.05-.42.7.05 1.07.72 1.07.72.63 1.07 1.64.76 2.04.58.06-.45.24-.76.44-.94-1.56-.18-3.2-.78-3.2-3.47 0-.77.27-1.39.72-1.88-.07-.18-.31-.89.07-1.86 0 0 .59-.19 1.92.72A6.67 6.67 0 018 4.92c.59 0 1.19.08 1.75.23 1.33-.9 1.92-.72 1.92-.72.38.97.14 1.68.07 1.86.45.49.72 1.11.72 1.88 0 2.7-1.64 3.29-3.2 3.47.25.22.48.65.48 1.31v1.94c0 .19.13.4.48.34A6.995 6.995 0 0015 8C15 4.13 11.87 1 8 1z" />
    </svg>
  );
}

export default function GithubLoginButton() {
  return (
    <Link
      href="/feed"
      id="github-oauth-btn"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        width: "100%",
        padding: "13px 20px",
        borderRadius: 8,
        fontSize: 15,
        fontWeight: 600,
        color: "#fff",
        textDecoration: "none",
        background: "#21262D",
        border: "1px solid rgba(255,255,255,0.12)",
        transition: "background 0.15s, border-color 0.15s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background = "#30363D";
        (e.currentTarget as HTMLElement).style.borderColor =
          "rgba(255,255,255,0.2)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background = "#21262D";
        (e.currentTarget as HTMLElement).style.borderColor =
          "rgba(255,255,255,0.12)";
      }}
    >
      <GithubIcon />
      Continue with GitHub
    </Link>
  );
}
