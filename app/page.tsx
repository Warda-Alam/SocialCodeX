import type { Metadata } from "next";
import Link from "next/link";
import FeatureCard from "./_components/FeatureCard";

export const metadata: Metadata = {
  title: "SocialCodeX — Your dev story, one place",
  description:
    "GitHub + LeetCode + tech feed + profile — unified into one auto-updating developer platform.",
};

export default function LandingPage() {
  return (
    <main
      style={{ minHeight: "100vh", background: "#0D1117", color: "#E6EDF3" }}
    >
      {/* ── NAV ──────────────────────────────────────────────────────────── */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(13,17,23,0.88)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          padding: "0 24px",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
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
            style={{ fontWeight: 700, fontSize: 17, letterSpacing: "-0.02em" }}
          >
            Social<span style={{ color: "#A78BFA" }}>CodeX</span>
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Link
            href="/login"
            style={{
              padding: "7px 16px",
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 500,
              color: "#8B949E",
              textDecoration: "none",
              transition: "color 0.15s",
            }}
          >
            Log in
          </Link>
          <Link
            href="/login"
            style={{
              padding: "7px 18px",
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 600,
              color: "#fff",
              textDecoration: "none",
              background: "#7C3AED",
              transition: "background 0.15s",
            }}
          >
            Get started free
          </Link>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        style={{
          textAlign: "center",
          padding: "100px 24px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Radial glow background */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: 800,
            height: 500,
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,58,237,0.22) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        {/* Grid pattern overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 80%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", maxWidth: 780, margin: "0 auto" }}>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 14px",
              borderRadius: 9999,
              border: "1px solid rgba(124,58,237,0.35)",
              background: "rgba(124,58,237,0.1)",
              fontSize: 13,
              color: "#A78BFA",
              marginBottom: 32,
              fontWeight: 500,
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#22C55E",
              }}
            />
            Now in public beta — free forever for students
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: "clamp(40px, 7vw, 72px)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              marginBottom: 24,
              background: "linear-gradient(135deg, #E6EDF3 40%, #A78BFA 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Your dev story,
            <br />
            one place.
          </h1>

          {/* Subheading */}
          <p
            style={{
              fontSize: "clamp(16px, 2.5vw, 20px)",
              color: "#8B949E",
              lineHeight: 1.7,
              marginBottom: 48,
              maxWidth: 540,
              margin: "0 auto 48px",
            }}
          >
            GitHub + LeetCode + tech feed + profile — unified and auto-updating.
            No more juggling 5 platforms to prove your skills.
          </p>

          {/* CTA buttons */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/login"
              id="cta-get-started"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "13px 28px",
                borderRadius: 8,
                fontSize: 16,
                fontWeight: 700,
                color: "#fff",
                textDecoration: "none",
                background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
                boxShadow: "0 0 40px rgba(124,58,237,0.35)",
                transition: "all 0.2s",
              }}
            >
              Get started free
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8H13M9 4L13 8L9 12"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="/feed"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "13px 24px",
                borderRadius: 8,
                fontSize: 16,
                fontWeight: 600,
                color: "#E6EDF3",
                textDecoration: "none",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              See live demo
            </Link>
          </div>

          {/* Social proof */}
          <div
            style={{
              marginTop: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              flexWrap: "wrap",
            }}
          >
            {[
              { emoji: "🧑‍💻", stat: "2,400+", label: "developers" },
              { emoji: "⭐", stat: "4.9/5", label: "on Product Hunt" },
              { emoji: "🔗", stat: "5 platforms", label: "unified" },
            ].map(({ emoji, stat, label }) => (
              <div
                key={stat}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 14,
                  color: "#6E7681",
                }}
              >
                <span style={{ fontSize: 18 }}>{emoji}</span>
                <span style={{ fontWeight: 700, color: "#E6EDF3" }}>
                  {stat}
                </span>{" "}
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURE CARDS ────────────────────────────────────────────────── */}
      <section
        style={{ padding: "0 24px 100px", maxWidth: 1100, margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <h2
            style={{
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "-0.025em",
              marginBottom: 12,
            }}
          >
            Everything a dev needs — combined
          </h2>
          <p style={{ fontSize: 16, color: "#8B949E" }}>
            Three killer features in one platform
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {featureCards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section
        style={{
          padding: "80px 24px",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          background: "rgba(255,255,255,0.016)",
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              marginBottom: 12,
            }}
          >
            Set up in under 2 minutes
          </h2>
          <p style={{ color: "#8B949E", marginBottom: 56 }}>
            Connect once, auto-sync forever
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              gap: 0,
              flexWrap: "wrap",
            }}
          >
            {steps.map((step, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                    width: 180,
                    padding: "0 12px",
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      background: "rgba(124,58,237,0.12)",
                      border: "2px solid rgba(124,58,237,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 22,
                    }}
                  >
                    {step.icon}
                  </div>
                  <div
                    style={{ fontWeight: 600, fontSize: 14, color: "#E6EDF3" }}
                  >
                    {step.title}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "#6E7681",
                      textAlign: "center",
                      lineHeight: 1.5,
                    }}
                  >
                    {step.desc}
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div
                    style={{
                      color: "#30363D",
                      fontSize: 24,
                      padding: "0 4px",
                      alignSelf: "flex-start",
                      marginTop: 14,
                    }}
                  >
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ──────────────────────────────────────────────────── */}
      <section
        style={{ padding: "72px 24px", maxWidth: 900, margin: "0 auto" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 40,
            textAlign: "center",
          }}
        >
          {statsStrip.map(({ value, label }) => (
            <div key={label}>
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: "#A78BFA",
                  letterSpacing: "-0.03em",
                }}
              >
                {value}
              </div>
              <div style={{ fontSize: 14, color: "#6E7681", marginTop: 6 }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section
        style={{
          padding: "80px 24px",
          textAlign: "center",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 60% 80% at 50% 100%, rgba(124,58,237,0.14) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative", maxWidth: 600, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "clamp(28px, 5vw, 42px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              marginBottom: 16,
            }}
          >
            Ready to own your dev identity?
          </h2>
          <p style={{ color: "#8B949E", fontSize: 16, marginBottom: 36 }}>
            Join 2,400+ developers who already have their story in one place.
          </p>
          <Link
            href="/login"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "14px 32px",
              borderRadius: 8,
              fontSize: 16,
              fontWeight: 700,
              color: "#fff",
              textDecoration: "none",
              background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
              boxShadow: "0 0 50px rgba(124,58,237,0.3)",
            }}
          >
            Start for free — no credit card
          </Link>
          <p style={{ fontSize: 12, color: "#6E7681", marginTop: 16 }}>
            We only read public GitHub data. Your code stays yours.
          </p>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.07)",
          padding: "28px 24px",
          textAlign: "center",
        }}
      >
        <p style={{ fontSize: 13, color: "#6E7681" }}>
          © 2026 SocialCodeX · Built by developers, for developers
        </p>
      </footer>
    </main>
  );
}

// ─── Feature Card data & component ───────────────────────────────────────────
const featureCards = [
  {
    icon: "📊",
    accent: "#22C55E",
    accentBg: "rgba(34,197,94,0.08)",
    title: "Live GitHub Activity",
    desc: "Your contribution heatmap, pinned repos, commit streak, and PR history — all auto-synced directly from GitHub.",
    bullets: ["Contribution heatmap", "Pinned repo cards", "Commit & PR stats"],
  },
  {
    icon: "🔥",
    accent: "#7C3AED",
    accentBg: "rgba(124,58,237,0.08)",
    title: "Coding Streak Tracker",
    desc: "Track your LeetCode grind with a problem-solved donut chart, daily streaks, and a per-difficulty breakdown.",
    bullets: [
      "Easy / Medium / Hard split",
      "Daily streak counter",
      "Weekly leaderboard",
    ],
  },
  {
    icon: "📡",
    accent: "#3B82F6",
    accentBg: "rgba(59,130,246,0.08)",
    title: "Tech Feed Curated for Devs",
    desc: "A single feed of DEV.to articles, Hacker News trending links, and posts from developers you follow.",
    bullets: [
      "DEV.to articles",
      "Hacker News trending",
      "Posts from followees",
    ],
  },
];

const steps = [
  {
    icon: "🔐",
    title: "Sign in with GitHub",
    desc: "One click OAuth, we only read public data.",
  },
  {
    icon: "⚙️",
    title: "Add your handles",
    desc: "Connect LeetCode, DEV.to, and Twitter.",
  },
  {
    icon: "✨",
    title: "Your profile is live",
    desc: "Share your unified dev page instantly.",
  },
];

const statsStrip = [
  { value: "2,400+", label: "Developers onboarded" },
  { value: "847k", label: "Commits tracked" },
  { value: "128k", label: "Problems solved" },
  { value: "98%", label: "Weekly active users" },
];
