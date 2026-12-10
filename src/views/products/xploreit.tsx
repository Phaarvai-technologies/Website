import ProductPage from "@/views/products/ProductPage";
import { xploreitContent } from "@/content/xploreit";

/** Hero visual: a walkthrough frame with machine detections marked. */
function XPloreitVisual() {
  const detections = [
    { x: 24, y: 96, w: 150, h: 120, label: "CNC lathe", conf: "draft" },
    { x: 196, y: 76, w: 132, h: 140, label: "VMC", conf: "draft" },
    { x: 350, y: 110, w: 120, h: 106, label: "Surface grinder", conf: "in check" },
  ];
  return (
    <figure className="w-full">
      <div className="bg-white/85 border border-border rounded-2xl p-4 sm:p-6 shadow-sm overflow-hidden">
        <svg
          viewBox="0 0 500 300"
          className="w-full h-auto"
          role="img"
          aria-label="Illustrative walkthrough frame: three machines on a factory floor with detection boxes and labels."
        >
          <rect x="0" y="0" width="500" height="300" rx="12" fill="hsl(210 30% 95%)" />
          <line x1="0" y1="232" x2="500" y2="232" stroke="hsl(214 20% 84%)" strokeWidth="2" />
          {detections.map((d) => (
            <g key={d.label}>
              <rect
                x={d.x + 14}
                y={d.y + 26}
                width={d.w - 28}
                height={d.h - 26}
                rx="6"
                fill="hsl(214 30% 88%)"
                stroke="hsl(214 20% 78%)"
              />
              <rect
                x={d.x}
                y={d.y}
                width={d.w}
                height={d.h}
                rx="8"
                fill="none"
                stroke={d.conf === "draft" ? "#D95D0B" : "#0E7C86"}
                strokeWidth="2"
                strokeDasharray={d.conf === "draft" ? "0" : "5 4"}
              />
              <rect x={d.x} y={d.y - 24} width={d.label.length * 7.4 + 16} height="20" rx="10" fill={d.conf === "draft" ? "#D95D0B" : "#0E7C86"} />
              <text x={d.x + 8} y={d.y - 10} fontSize="11" fontWeight="700" fill="white">
                {d.label}
              </text>
            </g>
          ))}
          <g>
            <rect x="24" y="250" width="300" height="34" rx="17" fill="white" stroke="hsl(214 20% 86%)" />
            <circle cx="44" cy="267" r="5" fill="#1F9D66" />
            <text x="58" y="271" fontSize="12" fontWeight="600" fill="hsl(214 68% 14%)">
              Nameplate read · draft record updated
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="text-[13px] text-muted-foreground mt-3 max-w-2xl">
        A walkthrough frame, illustrated: machines detected and labelled, each one drafted into
        the capability record for verification.
      </figcaption>
    </figure>
  );
}

export default function XPloreitProduct() {
  return <ProductPage content={xploreitContent} heroVisual={<XPloreitVisual />} ariaName="XPloreit" />;
}
