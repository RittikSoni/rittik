"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaGooglePlay, FaApple, FaGithub, FaYoutube, FaExternalLinkAlt } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";

const ProjectItem = ({
  title,
  description,
  image,
  sourceCode,
  projectLink,
  appStoreLink,
  youtubeLink,
  websiteLink,
  alt,
  tags = [],
  featured,
}) => {
  const [active, setActive] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const actions = [
    projectLink && {
      key: "play",
      href: projectLink,
      label: "Play Store",
      Icon: FaGooglePlay,
      iconSize: 12,
      bg: "linear-gradient(90deg, #0891b2, #06b6d4)",
      color: "#fff",
      border: "none",
      shadow: "0 2px 14px rgba(6,182,212,0.4)",
    },
    appStoreLink && {
      key: "appstore",
      href: appStoreLink,
      label: "App Store",
      Icon: FaApple,
      iconSize: 14,
      bg: "linear-gradient(90deg, #0f172a, #1e3a5f)",
      color: "#93c5fd",
      border: "1.5px solid rgba(147,197,253,0.35)",
      shadow: "none",
    },
    websiteLink && {
      key: "web",
      href: websiteLink,
      label: "View Project",
      Icon: FaExternalLinkAlt,
      iconSize: 10,
      bg: "linear-gradient(90deg, #0e7490, #06b6d4)",
      color: "#fff",
      border: "none",
      shadow: "0 2px 14px rgba(6,182,212,0.35)",
    },
    youtubeLink && {
      key: "yt",
      href: youtubeLink,
      label: "Watch Demo",
      Icon: FaYoutube,
      iconSize: 14,
      bg: "linear-gradient(90deg, #b91c1c, #ef4444)",
      color: "#fff",
      border: "none",
      shadow: "0 2px 14px rgba(239,68,68,0.35)",
    },
    sourceCode && {
      key: "github",
      href: sourceCode,
      label: "Source Code",
      Icon: FaGithub,
      iconSize: 13,
      bg: "rgba(255,255,255,0.12)",
      color: "#fff",
      border: "1.5px solid rgba(255,255,255,0.28)",
      shadow: "none",
    },
  ].filter(Boolean);

  return (
    <div
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      style={{
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
        background: "var(--card-bg)",
        border: active
          ? "1.5px solid var(--accent-cyan-light)"
          : "1.5px solid var(--border-subtle)",
        boxShadow: active
          ? "0 8px 48px 0 rgba(6,182,212,0.22), 0 2px 8px rgba(0,0,0,0.45)"
          : "0 2px 24px rgba(0,0,0,0.15)",
        transition:
          "border 0.3s ease, box-shadow 0.3s ease, transform 0.3s cubic-bezier(.22,.68,0,1.2)",
        transform: active ? "translateY(-6px) scale(1.012)" : "translateY(0) scale(1)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
    >
      {featured && (
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 14,
            zIndex: 20,
            background: "linear-gradient(90deg, #0891b2 0%, #06b6d4 100%)",
            color: "#fff",
            fontSize: "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "3px 10px",
            borderRadius: "99px",
            boxShadow: "0 2px 12px rgba(6,182,212,0.5)",
            pointerEvents: "none",
          }}
        >
          ✦ Featured
        </div>
      )}

      {/* Image + tap/hover reveal overlay */}
      <div
        onClick={() => setActive((prev) => !prev)}
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16/9",
          overflow: "hidden",
          cursor: "pointer",
        }}
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          style={{
            objectFit: "cover",
            transition: "transform 0.5s cubic-bezier(.22,.68,0,1.1), filter 0.35s ease",
            transform: active ? "scale(1.07)" : "scale(1)",
            filter: isDark
              ? active
                ? "brightness(0.28) blur(1.5px)"
                : "brightness(0.86)"
              : active
                ? "brightness(0.38) blur(1.5px)"
                : "brightness(0.97)",
          }}
        />

        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: isDark
              ? "linear-gradient(180deg, transparent 45%, rgba(10,10,20,0.92) 100%)"
              : "linear-gradient(180deg, transparent 50%, rgba(255,255,255,0.65) 100%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            opacity: active ? 1 : 0,
            transform: active ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.3s ease, transform 0.3s ease",
            pointerEvents: active ? "auto" : "none",
          }}
        >
          <p
            style={{
              color: "#fff",
              fontSize: "0.82rem",
              lineHeight: 1.6,
              textAlign: "center",
              marginBottom: "16px",
              textShadow: "0 1px 8px rgba(0,0,0,0.7)",
              display: "-webkit-box",
              WebkitLineClamp: 4,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {description}
          </p>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
            {actions.map(({ key, href, label, Icon, iconSize, bg, color, border, shadow }) => (
              <Link
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 15px",
                  borderRadius: "99px",
                  background: bg,
                  border,
                  color,
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  boxShadow: shadow,
                  textDecoration: "none",
                  backdropFilter: key === "github" ? "blur(8px)" : undefined,
                }}
              >
                <Icon size={iconSize} />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Card footer with always-visible quick links for mobile/touch users */}
      <div style={{ padding: "14px 18px 16px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
            marginBottom: "8px",
          }}
        >
          <h3
            style={{
              color: active ? "var(--accent-cyan-light)" : "var(--text-primary)",
              fontSize: "1rem",
              fontWeight: 700,
              letterSpacing: "0.01em",
              lineHeight: 1.3,
              transition: "color 0.25s ease",
              margin: 0,
            }}
          >
            {title}
          </h3>

          {actions.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
              {actions.map(({ key, href, label, Icon, iconSize }) => (
                <Link
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} — ${label}`}
                  title={label}
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "8px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-secondary)",
                    background: "var(--card-hover-bg)",
                    border: "1px solid var(--border-subtle)",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                  className="hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Icon size={iconSize} />
                </Link>
              ))}
            </div>
          )}
        </div>

        {tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: "0.6rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-secondary)",
                  background: "var(--card-hover-bg)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "6px",
                  padding: "2px 8px",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectItem;
