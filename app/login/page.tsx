import type { Metadata } from "next";
import Link from "next/link";
import GithubLoginButton from "../_components/GithubLoginButton";

export const metadata: Metadata = {
  title: "Sign in — SocialCodeX",
  description:
    "Sign in with GitHub to access your unified developer profile on SocialCodeX.",
};

export default function LoginPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0D1117",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Logo */}
      <Link
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          textDecoration: "none",
          marginBottom: 48,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
            <path
              d="M3 4.5L8 2L13 4.5V8C13 11 8 14 8 14C8 14 3 11 3 8V4.5Z"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M6 8L7.5 9.5L10.5 6.5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span
          style={{
            fontWeight: 700,
            fontSize: 20,
            color: "#E6EDF3",
            letterSpacing: "-0.02em",
          }}
        >
          Social<span style={{ color: "#A78BFA" }}>CodeX</span>
        </span>
      </Link>

      {/* Login card */}
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "#161B22",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 14,
          padding: "40px 36px",
          position: "relative",
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <h1
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              marginBottom: 8,
              color: "#E6EDF3",
            }}
          >
            Welcome to SocialCodeX
          </h1>
          <p style={{ fontSize: 14, color: "#8B949E", lineHeight: 1.6 }}>
            Sign in to build your unified developer profile
          </p>
        </div>

        {/* GitHub button */}
        <GithubLoginButton />

        {/* Separator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            margin: "24px 0",
          }}
        >
          <div
            style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }}
          />
          <span style={{ fontSize: 12, color: "#484F58" }}>or</span>
          <div
            style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }}
          />
        </div>

        {/* Email (coming soon) */}
        <button
          disabled
          style={{
            width: "100%",
            padding: "13px 20px",
            borderRadius: 8,
            fontSize: 15,
            fontWeight: 500,
            color: "#484F58",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            cursor: "not-allowed",
          }}
        >
          Email login — coming soon
        </button>

        {/* Trust tagline */}
        <div
          style={{
            marginTop: 28,
            padding: "12px 14px",
            borderRadius: 8,
            background: "rgba(34,197,94,0.06)",
            border: "1px solid rgba(34,197,94,0.15)",
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
          }}
        >
          <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>🔒</span>
          <p
            style={{
              fontSize: 13,
              color: "#8B949E",
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            <strong style={{ color: "#22C55E" }}>
              We only read your public GitHub data.
            </strong>{" "}
            No private repos, no write access, no selling — ever.
          </p>
        </div>
      </div>

      {/* Footer */}
      <p
        style={{
          marginTop: 32,
          fontSize: 13,
          color: "#484F58",
          textAlign: "center",
        }}
      >
        By continuing, you agree to our{" "}
        <a href="#" style={{ color: "#6E7681", textDecoration: "underline" }}>
          Terms
        </a>{" "}
        and{" "}
        <a href="#" style={{ color: "#6E7681", textDecoration: "underline" }}>
          Privacy Policy
        </a>
        .
      </p>
    </main>
  );
}
