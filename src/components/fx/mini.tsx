/**
 * Mini visualisations for the bento capability tiles: each tile shows
 * the work, not an illustration of it. Pure SVG, decorative, aria-hidden.
 */
export function Sparkline({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 220 64" className="w-full h-16" aria-hidden>
      <polyline
        points="0,50 30,46 60,48 90,38 120,40 150,28 180,24 220,14"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polyline
        points="0,58 30,56 60,57 90,54 120,55 150,52 180,51 220,49"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.35"
        strokeDasharray="4 4"
      />
      <circle cx="180" cy="24" r="3.5" fill={color} />
      <text x="150" y="12" fontSize="10" fontWeight="700" fill={color}>
        waste found
      </text>
    </svg>
  );
}

export function TwinBox({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 220 64" className="w-full h-16" aria-hidden>
      <g fill="none" stroke={color} strokeWidth="1.8">
        <rect x="30" y="14" width="70" height="38" rx="4" />
        <rect x="120" y="14" width="70" height="38" rx="4" opacity="0.55" />
        <line x1="100" y1="33" x2="120" y2="33" strokeDasharray="4 3" />
        <line x1="44" y1="26" x2="86" y2="26" opacity="0.6" />
        <line x1="44" y1="40" x2="86" y2="40" opacity="0.6" />
        <line x1="134" y1="26" x2="176" y2="26" opacity="0.6" />
        <line x1="134" y1="40" x2="176" y2="40" opacity="0.6" />
      </g>
      <circle cx="155" cy="33" r="3.5" fill={color} className="fx-node" />
      <text x="30" y="10" fontSize="10" fontWeight="700" fill={color}>
        real
      </text>
      <text x="120" y="10" fontSize="10" fontWeight="700" fill={color} opacity="0.7">
        twin, live
      </text>
    </svg>
  );
}

export function MiniGraph({ color }: { color: string }) {
  const nodes = [
    { x: 30, y: 18 },
    { x: 30, y: 46 },
    { x: 95, y: 32 },
    { x: 160, y: 16 },
    { x: 160, y: 48 },
    { x: 200, y: 32 },
  ];
  const edges: Array<[number, number]> = [
    [0, 2],
    [1, 2],
    [2, 3],
    [2, 4],
    [3, 5],
    [4, 5],
  ];
  return (
    <svg viewBox="0 0 220 64" className="w-full h-16" aria-hidden>
      {edges.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke={color}
          strokeWidth="1.4"
          opacity="0.45"
        />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={i === 5 ? 6 : 4.5} fill={i === 5 ? color : "white"} stroke={color} strokeWidth="2" />
      ))}
      <text x="176" y="14" fontSize="10" fontWeight="700" fill={color}>
        match
      </text>
    </svg>
  );
}

export function CityDots({ color }: { color: string }) {
  const dots = [
    [20, 44], [48, 30], [76, 48], [104, 22], [132, 40], [160, 26], [188, 46], [205, 30],
  ] as const;
  return (
    <svg viewBox="0 0 220 64" className="w-full h-16" aria-hidden>
      <polyline
        points={dots.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="1.4"
        opacity="0.4"
      />
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill={color} opacity={0.45 + (i % 3) * 0.25} />
      ))}
      <circle cx="104" cy="22" r="6" fill="none" stroke={color} strokeWidth="1.6" className="fx-node" />
    </svg>
  );
}

export function Waveform({ color }: { color: string }) {
  const bars = [10, 18, 26, 14, 34, 44, 30, 48, 38, 22, 40, 28, 16, 32, 20, 12];
  return (
    <svg viewBox="0 0 220 64" className="w-full h-16" aria-hidden>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={8 + i * 13}
          y={32 - h / 2}
          width="7"
          height={h}
          rx="3.5"
          fill={color}
          opacity={0.35 + (h / 48) * 0.6}
        />
      ))}
    </svg>
  );
}

export function BarsMini({ color }: { color: string }) {
  const rows = [
    { w: 150, o: 1 },
    { w: 110, o: 0.75 },
    { w: 180, o: 0.9 },
    { w: 80, o: 0.6 },
  ];
  return (
    <svg viewBox="0 0 220 64" className="w-full h-16" aria-hidden>
      {rows.map((r, i) => (
        <g key={i}>
          <rect x="8" y={8 + i * 14} width="204" height="8" rx="4" fill={color} opacity="0.14" />
          <rect x="8" y={8 + i * 14} width={r.w} height="8" rx="4" fill={color} opacity={r.o} />
        </g>
      ))}
    </svg>
  );
}
