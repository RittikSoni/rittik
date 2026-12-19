import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiGrid, FiHome } from "react-icons/fi";
import UfoCatchGame from "@/components/notFound/UfoCatchGame";

export default function NotFound() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    setMounted(true);

    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const colors = ["#06b6d4", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"];
    const particles = Array.from({ length: 52 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.5 + 0.2,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handleGoBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <>
      <Head>
        <title>404 — Page Not Found | Rittik Soni</title>
        <meta name="robots" content="noindex" />
      </Head>

      <main
        style={{
          minHeight: "100vh",
          background: "var(--bg-primary)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          padding: "24px",
          transition: "background 0.4s ease",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-120px",
            left: "-80px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(139,92,246,0.14) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "-100px",
            right: "-60px",
            width: "460px",
            height: "460px",
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(6,182,212,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            maxWidth: "520px",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          {/* Glitchy 404 */}
          <div style={{ position: "relative", marginBottom: "4px" }}>
            <style>{`
              @keyframes glitch-a {
                0%,94%,100% { clip-path: inset(0 0 100% 0); transform: translate(0); }
                95% { clip-path: inset(18% 0 62% 0); transform: translate(-4px, 2px); }
                97% { clip-path: inset(60% 0 12% 0); transform: translate(4px, -2px); }
              }
              @keyframes glitch-b {
                0%,91%,100% { clip-path: inset(0 0 100% 0); transform: translate(0); }
                92% { clip-path: inset(42% 0 38% 0); transform: translate(4px, 1px); }
                94% { clip-path: inset(72% 0 6% 0); transform: translate(-4px, -1px); }
              }
              @media (prefers-reduced-motion: reduce) {
                .glitch-layer { animation: none !important; opacity: 0; }
              }
            `}</style>
            <h1
              style={{
                fontSize: "clamp(6.5rem, 21vw, 12.5rem)",
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: "-0.04em",
                background: "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 52%, #ec4899 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                margin: 0,
                userSelect: "none",
              }}
            >
              404
            </h1>
            <div
              className="glitch-layer"
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                fontSize: "clamp(6.5rem, 21vw, 12.5rem)",
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: "-0.04em",
                background: "linear-gradient(135deg, #06b6d4, #8b5cf6, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "glitch-a 4s linear infinite",
              }}
            >
              404
            </div>
            <div
              className="glitch-layer"
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                fontSize: "clamp(6.5rem, 21vw, 12.5rem)",
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: "-0.04em",
                background: "linear-gradient(135deg, #ec4899, #8b5cf6, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "glitch-b 4s linear infinite",
              }}
            >
              404
            </div>
          </div>

          <UfoCatchGame />

          <h2
            style={{
              fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: "10px",
            }}
          >
            Lost in the void?
          </h2>

          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.96rem",
              maxWidth: "390px",
              lineHeight: 1.7,
              margin: "0 auto 30px",
            }}
          >
            This page doesn&apos;t exist (yet). Catch the UFO for bonus vibes, or jump back to explore my work.
          </p>

          <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={handleGoBack}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "10px 20px",
                borderRadius: "99px",
                background: "var(--card-bg)",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-secondary)",
                fontSize: "0.85rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <FiArrowLeft size={15} /> Go back
            </button>

            <Link
              href="/#projects"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "10px 20px",
                borderRadius: "99px",
                background: "var(--card-bg)",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-primary)",
                fontSize: "0.85rem",
                fontWeight: 600,
                textDecoration: "none",
                transition: "all 0.2s ease",
              }}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <FiGrid size={15} /> Projects
            </Link>

            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "10px 20px",
                borderRadius: "99px",
                background: "linear-gradient(135deg, #06b6d4, #8b5cf6)",
                color: "#fff",
                fontSize: "0.85rem",
                fontWeight: 600,
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(6,182,212,0.3)",
                transition: "all 0.2s ease",
              }}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <FiHome size={15} /> Back to Home
            </Link>
          </div>

          <p
            style={{
              marginTop: "42px",
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              letterSpacing: "0.05em",
            }}
          >
            — King Rittik
          </p>
        </div>
      </main>
    </>
  );
}
