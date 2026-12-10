"use client";

import { useRef, type ReactNode } from "react";

/**
 * Spotlight card in the Magic Card pattern: a soft light follows the
 * pointer. All content is fully visible without hover, touch or JS;
 * the spotlight is decoration only.
 */
export default function SpotCard({
  children,
  accent,
  className = "",
}: {
  children: ReactNode;
  accent: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`fx-spot ${className}`}
      style={{ ["--spot-color" as string]: accent }}
    >
      {children}
    </div>
  );
}
