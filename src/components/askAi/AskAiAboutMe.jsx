"use client";
import React, { useState } from "react";
import { AI_PROVIDERS } from "@/data/askAiData";
import { useTheme } from "@/context/ThemeContext";
import { AiProviderIcon } from "./AiProviderIcons";

const AskAiAboutMe = ({
  title = "Ask AI about Rittik",
  align = "left",
  compact = false,
  className = "",
}) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [activeId, setActiveId] = useState(null);
  const isCentered = align === "center";

  const tileSize = compact ? 30 : 38;
  const tileRadius = compact ? 9 : 11;
  const iconSize = compact ? 14 : 18;
  const gap = compact ? 6 : 8;

  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isCentered ? "center" : "flex-start",
        gap: compact ? "6px" : "8px",
      }}
    >
      <div
        role="group"
        aria-label={title}
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: isCentered ? "center" : "flex-start",
          gap: `${gap}px`,
        }}
      >
        {AI_PROVIDERS.map((provider) => {
          const isActive = activeId === provider.id;
          return (
            <div
              key={provider.id}
              style={{ position: "relative", display: "inline-flex" }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "calc(100% + 6px)",
                  left: "50%",
                  transform: isActive
                    ? "translateX(-50%) translateY(0)"
                    : "translateX(-50%) translateY(3px)",
                  padding: "3px 7px",
                  borderRadius: "6px",
                  background: isDark ? "#0f172a" : "#1e293b",
                  color: "#f8fafc",
                  fontSize: "0.62rem",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  pointerEvents: "none",
                  opacity: isActive ? 1 : 0,
                  transition: "opacity 0.16s ease, transform 0.16s ease",
                  zIndex: 10,
                }}
              >
                {provider.name}
              </span>

              <a
                href={provider.href}
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label={`${title} on ${provider.name}`}
                onMouseEnter={() => setActiveId(provider.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(provider.id)}
                onBlur={() => setActiveId(null)}
                style={{
                  width: `${tileSize}px`,
                  height: `${tileSize}px`,
                  borderRadius: `${tileRadius}px`,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: isActive ? provider.accentSoft : "var(--card-bg)",
                  border: isActive
                    ? `1px solid ${provider.accent}`
                    : "1px solid var(--border-subtle)",
                  transform: isActive ? "translateY(-2px)" : "none",
                  boxShadow: isActive ? `0 4px 14px ${provider.accentSoft}` : "none",
                  transition: "all 0.2s ease",
                  textDecoration: "none",
                }}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <AiProviderIcon
                  src={provider.logo}
                  name={provider.name}
                  monochrome={provider.monochrome}
                  isDark={isDark}
                  size={iconSize}
                />
              </a>
            </div>
          );
        })}
      </div>

      <span
        style={{
          fontSize: compact ? "0.68rem" : "0.75rem",
          fontWeight: compact ? 500 : 600,
          color: compact ? "var(--text-muted)" : "var(--text-secondary)",
          letterSpacing: "0.01em",
        }}
      >
        {title}
      </span>
    </div>
  );
};

export default AskAiAboutMe;
