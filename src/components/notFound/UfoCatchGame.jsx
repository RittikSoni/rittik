"use client";
import React, { useEffect, useRef, useState } from "react";

const QUIPS = [
  "Still not a 200 OK",
  "Whoa, fast reflexes!",
  "404: Gravity not found",
  "Beam me to production",
  "Better than fixing CSS",
  "High score unlocked?",
  "Okay… maybe check Projects",
];

const SPOTS = [
  { x: 0, y: 0 },
  { x: -72, y: -12 },
  { x: 74, y: -10 },
  { x: -48, y: 12 },
  { x: 52, y: 10 },
  { x: -24, y: -16 },
  { x: 28, y: 14 },
];

const UfoCatchGame = () => {
  const [score, setScore] = useState(0);
  const [spotIndex, setSpotIndex] = useState(0);
  const [popped, setPopped] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCatch = () => {
    setScore((prev) => prev + 1);
    setSpotIndex((prev) => {
      const next = (prev + 1 + Math.floor(Math.random() * (SPOTS.length - 1))) % SPOTS.length;
      return next;
    });
    setPopped(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setPopped(false), 180);
  };

  const spot = SPOTS[spotIndex];
  const quip = score > 0 ? QUIPS[(score - 1) % QUIPS.length] : "Psst… tap the UFO";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        marginBottom: "28px",
      }}
    >
      <div
        style={{
          height: "72px",
          width: "220px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <button
          type="button"
          onClick={handleCatch}
          aria-label="Catch the floating UFO"
          style={{
            fontSize: "2.4rem",
            lineHeight: 1,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "6px",
            transform: `translate(${spot.x}px, ${spot.y}px) scale(${popped ? 1.3 : 1}) rotate(${spot.x > 0 ? 8 : spot.x < 0 ? -8 : 0}deg)`,
            transition: "transform 0.28s cubic-bezier(.22,.68,0,1.35)",
            filter: "drop-shadow(0 6px 14px rgba(6,182,212,0.35))",
            userSelect: "none",
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-full"
        >
          🛸
        </button>
      </div>

      <span
        role="status"
        aria-live="polite"
        style={{
          fontSize: "0.72rem",
          fontWeight: 600,
          color: score > 0 ? "var(--accent-cyan)" : "var(--text-muted)",
          letterSpacing: "0.04em",
          padding: "4px 12px",
          borderRadius: "99px",
          background: "var(--card-bg)",
          border: "1px solid var(--border-subtle)",
          transition: "color 0.2s ease",
        }}
      >
        {score > 0 ? `Score ${score} · ${quip}` : quip}
      </span>
    </div>
  );
};

export default UfoCatchGame;
