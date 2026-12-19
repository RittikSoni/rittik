import React from "react";
import Image from "next/image";

/**
 * Renders an official AI provider SVG logo from /public/models_logo.
 * Adapts monochrome marks for dark/light theme contrast and locks
 * explicit dimensions for SVGs that omit width/height attributes.
 */
export function AiProviderIcon({ src, name, monochrome = false, isDark = true, size = 18 }) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      unoptimized
      style={{
        width: `${size}px`,
        height: `${size}px`,
        minWidth: `${size}px`,
        minHeight: `${size}px`,
        flexShrink: 0,
        objectFit: "contain",
        display: "block",
        filter: monochrome && isDark ? "brightness(0) invert(1)" : "none",
      }}
      title={name}
    />
  );
}
