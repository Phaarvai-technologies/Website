/**
 * Animated beam system diagram, in the pattern of Magic UI's Animated
 * Beam (MIT): real inputs flow into the Phaarvai core and out as
 * working outputs. Pure SVG + CSS so it stays light, with a static
 * rendering under prefers-reduced-motion.
 */
const inputs = [
  { label: "Sensors and meters", y: 36 },
  { label: "Building systems", y: 92 },
  { label: "Factory machines", y: 148 },
  { label: "Documents and forms", y: 204 },
  { label: "City and field data", y: 260 },
];

const outputs = [
  { label: "Live digital twin", y: 36 },
  { label: "Savings, ranked", y: 92 },
  { label: "Faults flagged early", y: 148 },
  { label: "Verified capability records", y: 204 },
  { label: "Answers in your language", y: 260 },
];

export default function SystemDiagram() {
  return (
    <figure className="w-full">
      <div className="bg-white/85 border border-border rounded-2xl p-4 sm:p-6 shadow-sm overflow-x-auto">
        <svg
          viewBox="0 0 880 300"
          className="w-full min-w-[560px] h-auto"
          role="img"
          aria-label="Diagram: sensors, building systems, factory machines, documents and city data flow into the Phaarvai AI core, producing a live digital twin, ranked savings, early fault flags, verified capability records and answers in your language."
        >
          {inputs.map((node) => (
            <g key={node.label}>
              <path
                d={`M 196 ${node.y + 14} C 320 ${node.y + 14}, 330 150, 428 150`}
                fill="none"
                stroke="hsl(214 20% 84%)"
                strokeWidth="1.5"
              />
              <path
                className="fx-beam"
                d={`M 196 ${node.y + 14} C 320 ${node.y + 14}, 330 150, 428 150`}
                fill="none"
                stroke="#D95D0B"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect x="16" y={node.y} width="180" height="28" rx="14" fill="white" stroke="hsl(214 20% 86%)" />
              <circle cx="34" cy={node.y + 14} r="4" fill="#0E7C86" className="fx-node" />
              <text x="48" y={node.y + 18} fontSize="12.5" fontWeight="600" fill="hsl(214 68% 14%)">
                {node.label}
              </text>
            </g>
          ))}

          <rect x="428" y="106" width="120" height="88" rx="16" fill="hsl(23 90% 42%)" />
          <text x="488" y="144" textAnchor="middle" fontSize="15" fontWeight="800" fill="white">
            Phaarvai
          </text>
          <text x="488" y="164" textAnchor="middle" fontSize="11" fontWeight="600" fill="hsl(30 100% 88%)">
            AI core
          </text>
          <text x="488" y="180" textAnchor="middle" fontSize="10" fill="hsl(30 100% 92%)">
            verified · private
          </text>

          {outputs.map((node) => (
            <g key={node.label}>
              <path
                d={`M 548 150 C 650 150, 660 ${node.y + 14}, 668 ${node.y + 14}`}
                fill="none"
                stroke="hsl(214 20% 84%)"
                strokeWidth="1.5"
              />
              <path
                className="fx-beam"
                d={`M 548 150 C 650 150, 660 ${node.y + 14}, 668 ${node.y + 14}`}
                fill="none"
                stroke="#1F9D66"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect x="668" y={node.y} width="196" height="28" rx="14" fill="white" stroke="hsl(214 20% 86%)" />
              <circle cx="686" cy={node.y + 14} r="4" fill="#D95D0B" className="fx-node" />
              <text x="700" y={node.y + 18} fontSize="12.5" fontWeight="600" fill="hsl(214 68% 14%)">
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="text-[13px] text-muted-foreground mt-3 max-w-2xl">
        One core, many systems: the same verified, privacy-first AI core runs under every Phaarvai
        product, from building energy to factory capability to documents in your language.
      </figcaption>
    </figure>
  );
}
