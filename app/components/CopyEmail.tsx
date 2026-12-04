"use client";

import { useState } from "react";

import { EMAIL } from "../data/links";

export default function CopyEmail({
  label = EMAIL,
  className = "",
  icon = true,
  leading,
}: {
  leading?: React.ReactNode;
  label?: string;
  className?: string;
  icon?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard is blocked or unavailable: open the mail app instead.
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      title="Copy email address"
      className={`inline-flex cursor-pointer items-center gap-2 ${className}`}
    >
      {leading}
      <span aria-live="polite">{copied ? "Email copied!" : label}</span>
      {icon && (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-[0.85em] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4.5 4.5v-3h10v10h-3" />
        <rect x="1.5" y="4.5" width="10" height="10" />
      </svg>
      )}
    </button>
  );
}
