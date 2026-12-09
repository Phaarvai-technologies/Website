/**
 * The verified capability graph: XFactory's signature motif (see DESIGN.md).
 * Machine nodes, each carrying a verification state, connected to the work
 * they can take. Server-rendered inline SVG, no client JavaScript.
 *
 * Node copy is illustrative of a capability record (machine types and
 * processes), not data about any real factory.
 */

interface MachineNode {
  name: string;
  capability: string;
  state: "verified" | "pending";
  matched?: boolean;
}

const machines: MachineNode[] = [
  { name: "CNC Lathe", capability: "Turning, facing, threading", state: "verified", matched: true },
  { name: "Machining Centre", capability: "3-axis milling, drilling", state: "verified", matched: true },
  { name: "Press Brake", capability: "Sheet metal bending", state: "verified" },
  { name: "Surface Grinder", capability: "Flat grinding, finishing", state: "pending" },
];

const NODE_X = 16;
const NODE_W = 216;
const NODE_H = 72;
const NODE_GAP = 22;
const REQ_X = 392;
const REQ_Y = 150;
const REQ_W = 192;
const REQ_H = 104;
const REQ_CY = REQ_Y + REQ_H / 2;

function nodeY(index: number) {
  return 16 + index * (NODE_H + NODE_GAP);
}

function VerifiedMark({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={9} fill="hsl(var(--primary))" />
      <path
        d={`M ${x - 4.5} ${y} l 3 3 l 6 -6.5`}
        fill="none"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function CapabilityGraph({ className }: { className?: string }) {
  const height = nodeY(machines.length - 1) + NODE_H + 16;

  return (
    <svg
      viewBox={`0 0 600 ${height}`}
      className={className}
      role="img"
      aria-labelledby="capgraph-title capgraph-desc"
      preserveAspectRatio="xMidYMid meet"
    >
      <title id="capgraph-title">Verified capability graph</title>
      <desc id="capgraph-desc">
        Four factory machines, three with verified capability records and one
        awaiting verification, connected to a new work requirement that matches
        the verified machines.
      </desc>

      {/* Edges. Matched edges carry a bright flowing overlay (the living
          part of the motif); the reduced-motion rule in globals.css
          collapses the animation. */}
      {machines.map((machine, i) => {
        const cy = nodeY(i) + NODE_H / 2;
        const d = `M ${NODE_X + NODE_W} ${cy} C 320 ${cy}, 312 ${REQ_CY}, ${REQ_X} ${REQ_CY}`;
        return (
          <g key={`edge-${machine.name}`}>
            <path
              d={d}
              fill="none"
              stroke={machine.matched ? "hsl(var(--primary))" : "hsl(var(--border))"}
              strokeWidth={machine.matched ? 2 : 1.5}
            />
            {machine.matched && (
              <path
                d={d}
                fill="none"
                stroke="hsl(var(--primary-bright))"
                strokeWidth={2}
                strokeLinecap="round"
                className="capgraph-flow"
                aria-hidden
              />
            )}
          </g>
        );
      })}

      {/* Machine nodes */}
      {machines.map((machine, i) => {
        const y = nodeY(i);
        return (
          <g key={machine.name}>
            <rect
              x={NODE_X}
              y={y}
              width={NODE_W}
              height={NODE_H}
              rx={8}
              fill="hsl(var(--card))"
              stroke={machine.matched ? "hsl(var(--primary))" : "hsl(var(--border))"}
              strokeWidth={machine.matched ? 1.5 : 1}
            />
            <text
              x={NODE_X + 16}
              y={y + 30}
              fontSize={15}
              fontWeight={600}
              fill="hsl(var(--foreground))"
            >
              {machine.name}
            </text>
            <text
              x={NODE_X + 16}
              y={y + 52}
              fontSize={12.5}
              fill="hsl(var(--muted-foreground))"
            >
              {machine.capability}
            </text>
            {machine.state === "verified" ? (
              <>
                <VerifiedMark x={NODE_X + NODE_W - 16} y={y + 16} />
                <text
                  x={NODE_X + NODE_W - 30}
                  y={y + 20}
                  fontSize={10.5}
                  fontWeight={600}
                  letterSpacing="0.08em"
                  fill="hsl(var(--primary))"
                  textAnchor="end"
                >
                  VERIFIED
                </text>
              </>
            ) : (
              <text
                x={NODE_X + NODE_W - 14}
                y={y + 20}
                fontSize={10.5}
                fontWeight={600}
                letterSpacing="0.08em"
                fill="hsl(var(--muted-foreground))"
                textAnchor="end"
              >
                IN CHECK
              </text>
            )}
          </g>
        );
      })}

      {/* Requirement node */}
      <g>
        <rect
          x={REQ_X}
          y={REQ_Y}
          width={REQ_W}
          height={REQ_H}
          rx={8}
          fill="hsl(var(--foreground))"
          stroke="hsl(var(--foreground))"
        />
        <text
          x={REQ_X + 18}
          y={REQ_Y + 34}
          fontSize={11}
          fontWeight={600}
          letterSpacing="0.1em"
          fill="hsl(var(--background))"
          opacity={0.65}
        >
          NEW REQUIREMENT
        </text>
        <text
          x={REQ_X + 18}
          y={REQ_Y + 60}
          fontSize={15.5}
          fontWeight={600}
          fill="hsl(var(--background))"
        >
          Turned and milled parts
        </text>
        <text
          x={REQ_X + 18}
          y={REQ_Y + 82}
          fontSize={12.5}
          fill="hsl(var(--background))"
          opacity={0.75}
        >
          Matched to 2 verified machines
        </text>
      </g>
    </svg>
  );
}
