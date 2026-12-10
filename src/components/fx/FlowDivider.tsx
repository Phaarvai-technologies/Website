/**
 * Flowing divider: an animated stream line that carries the twin and
 * infrastructure motif between sections, so the visual thread runs
 * through the whole page. Decorative; static under reduced motion.
 */
export default function FlowDivider({ color = "#D95D0B" }: { color?: string }) {
  return (
    <div className="relative h-10 overflow-hidden" aria-hidden>
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="w-full h-full block">
        <path
          d="M 0 20 C 200 4, 380 36, 600 20 C 820 4, 1000 36, 1200 20"
          fill="none"
          stroke="hsl(214 20% 86%)"
          strokeWidth="1.5"
        />
        <path
          d="M 0 20 C 200 4, 380 36, 600 20 C 820 4, 1000 36, 1200 20"
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          className="fx-beam-wide"
        />
        <circle cx="300" cy="14" r="3.5" fill={color} className="fx-node" />
        <circle cx="900" cy="26" r="3.5" fill={color} className="fx-node" />
      </svg>
    </div>
  );
}
