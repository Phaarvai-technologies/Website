/**
 * The digital twin scene: Phaarvai's signature visual. A critical
 * infrastructure landscape (factory, tower, solar and storage) drawn
 * as a light wireframe, with its live twin above it, data flowing
 * between the real assets and the twin, a scan line sweeping the
 * tower, and floating data chips. Pure SVG + CSS animation, static
 * under prefers-reduced-motion. Values on chips are illustrative.
 */
export default function TwinScene() {
  return (
    <figure className="w-full">
      <div className="relative bg-white/85 border border-border rounded-2xl shadow-sm overflow-hidden">
        <svg
          viewBox="0 0 960 430"
          className="w-full h-auto block"
          role="img"
          aria-label="Illustrative digital twin scene: a factory, an office tower, solar panels and battery storage on the ground, with a live wireframe twin of the tower above them and data flowing between the real assets and their twin."
        >
          <defs>
            <linearGradient id="twinFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0E7C86" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0E7C86" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          {/* blueprint ground grid */}
          <g stroke="hsl(214 30% 88%)" strokeWidth="1">
            {Array.from({ length: 13 }, (_, i) => (
              <line key={`v${i}`} x1={40 + i * 74} y1="330" x2={10 + i * 78} y2="402" />
            ))}
            <line x1="0" y1="344" x2="960" y2="344" />
            <line x1="0" y1="366" x2="960" y2="366" />
            <line x1="0" y1="392" x2="960" y2="392" />
          </g>

          {/* the twin: wireframe tower floating above */}
          <g className="fx-float">
            <g fill="none" stroke="url(#twinFade)" strokeWidth="1.6">
              <rect x="408" y="26" width="118" height="150" rx="6" />
              <line x1="408" y1="56" x2="526" y2="56" />
              <line x1="408" y1="86" x2="526" y2="86" />
              <line x1="408" y1="116" x2="526" y2="116" />
              <line x1="408" y1="146" x2="526" y2="146" />
              <line x1="447" y1="26" x2="447" y2="176" />
              <line x1="487" y1="26" x2="487" y2="176" />
            </g>
            <circle cx="467" cy="71" r="4" fill="#D95D0B" className="fx-node" />
            <circle cx="506" cy="131" r="4" fill="#1F9D66" className="fx-node" />
            <text x="467" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0E7C86" letterSpacing="2">
              DIGITAL TWIN · LIVE
            </text>
          </g>

          {/* sync beams: real tower to twin */}
          <path d="M 467 330 L 467 184" stroke="hsl(214 20% 84%)" strokeWidth="1.5" fill="none" />
          <path d="M 467 330 L 467 184" stroke="#0E7C86" strokeWidth="2.5" fill="none" strokeLinecap="round" className="fx-beam-y" />
          <path d="M 180 322 C 260 260, 380 220, 440 190" stroke="hsl(214 20% 84%)" strokeWidth="1.5" fill="none" />
          <path d="M 180 322 C 260 260, 380 220, 440 190" stroke="#D95D0B" strokeWidth="2" fill="none" strokeLinecap="round" className="fx-beam" />
          <path d="M 770 322 C 700 260, 580 220, 500 190" stroke="hsl(214 20% 84%)" strokeWidth="1.5" fill="none" />
          <path d="M 770 322 C 700 260, 580 220, 500 190" stroke="#1F9D66" strokeWidth="2" fill="none" strokeLinecap="round" className="fx-beam" />

          {/* factory, left */}
          <g fill="white" stroke="hsl(214 40% 30%)" strokeWidth="2">
            <path d="M 60 330 L 60 262 L 118 282 L 118 262 L 176 282 L 176 330 Z" />
            <rect x="196" y="216" width="16" height="114" />
            <rect x="84" y="298" width="26" height="32" fill="hsl(214 68% 14%)" stroke="none" />
          </g>
          <g fill="#0E7C86">
            <rect x="70" y="290" width="10" height="10" opacity="0.85" />
            <rect x="126" y="292" width="10" height="10" opacity="0.5" />
            <rect x="148" y="292" width="10" height="10" opacity="0.85" />
          </g>
          <circle cx="204" cy="206" r="5" fill="#D95D0B" className="fx-node" />
          <text x="118" y="356" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="hsl(215 16% 40%)">
            Factory · capacity verified
          </text>

          {/* tower, centre */}
          <g>
            <rect x="396" y="176" width="142" height="154" fill="white" stroke="hsl(214 40% 30%)" strokeWidth="2" />
            <g fill="#0E7C86">
              {Array.from({ length: 4 }, (_, r) =>
                Array.from({ length: 5 }, (_, c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={410 + c * 25}
                    y={192 + r * 32}
                    width="14"
                    height="18"
                    opacity={(r * 5 + c) % 3 === 0 ? 0.9 : (r * 5 + c) % 3 === 1 ? 0.35 : 0.6}
                  />
                ))
              )}
            </g>
            <rect x="396" y="176" width="142" height="154" fill="none" stroke="hsl(214 40% 30%)" strokeWidth="2" />
            <rect className="fx-scan" x="390" y="176" width="154" height="10" fill="#D95D0B" opacity="0.35" />
          </g>
          <text x="467" y="356" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="hsl(215 16% 40%)">
            Buildings · faults flagged early
          </text>

          {/* solar + storage, right */}
          <g fill="white" stroke="hsl(214 40% 30%)" strokeWidth="2">
            <path d="M 640 330 L 676 288 L 748 288 L 730 330 Z" fill="hsl(174 60% 92%)" />
            <line x1="668" y1="302" x2="738" y2="302" />
            <line x1="694" y1="288" x2="682" y2="330" />
            <line x1="720" y1="288" x2="706" y2="330" />
            <rect x="776" y="282" width="52" height="48" rx="6" />
          </g>
          <rect x="784" y="292" width="36" height="12" rx="3" fill="#1F9D66" opacity="0.85" stroke="none" />
          <circle cx="802" cy="272" r="5" fill="#1F9D66" className="fx-node" />
          <text x="736" y="356" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="hsl(215 16% 40%)">
            Energy · waste found, savings ranked
          </text>

          {/* wind turbine, far right */}
          <g stroke="hsl(214 40% 30%)" strokeWidth="2" fill="none">
            <line x1="892" y1="330" x2="892" y2="238" />
          </g>
          <g className="fx-spin-slow" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round">
            <line x1="892" y1="238" x2="892" y2="200" />
            <line x1="892" y1="238" x2="859" y2="257" />
            <line x1="892" y1="238" x2="925" y2="257" />
          </g>
          <circle cx="892" cy="238" r="4.5" fill="#7C3AED" stroke="none" />

          {/* floating data chips */}
          <g className="fx-float-late">
            <rect x="238" y="96" width="150" height="30" rx="15" fill="white" stroke="hsl(214 20% 86%)" />
            <circle cx="256" cy="111" r="4" fill="#D95D0B" />
            <text x="268" y="115" fontSize="12" fontWeight="700" fill="hsl(214 68% 14%)">
              Fault flagged · Bldg 12
            </text>
          </g>
          <g className="fx-float">
            <rect x="560" y="70" width="164" height="30" rx="15" fill="white" stroke="hsl(214 20% 86%)" />
            <circle cx="578" cy="85" r="4" fill="#1F9D66" />
            <text x="590" y="89" fontSize="12" fontWeight="700" fill="hsl(214 68% 14%)">
              Saving found · ranked #1
            </text>
          </g>
          <g className="fx-float-late">
            <rect x="586" y="196" width="172" height="30" rx="15" fill="white" stroke="hsl(214 20% 86%)" />
            <circle cx="604" cy="211" r="4" fill="#2563EB" />
            <text x="616" y="215" fontSize="12" fontWeight="700" fill="hsl(214 68% 14%)">
              Machine matched · verified
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="text-[13px] text-muted-foreground mt-3 max-w-2xl">
        Critical infrastructure, twinned live: the factory, the buildings and the energy systems
        Phaarvai works with, mirrored in a digital twin that watches, flags and ranks, all day.
        Illustrative view.
      </figcaption>
    </figure>
  );
}
