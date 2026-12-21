import React from "react";

/**
 * Detailed yellow-and-maroon S.N. Public School bus with suspension bob group,
 * blinking amber hazard lights, headlights, and driver silhouette.
 */
export function SchoolBusGroup({
  x = 0,
  y = 0,
  scale = 1,
}: {
  x?: number;
  y?: number;
  scale?: number;
}) {
  return (
    <g
      data-story="school-bus"
      transform={`translate(${x}, ${y}) scale(${scale})`}
    >
      {/* contact shadow */}
      <ellipse cx="145" cy="116" rx="128" ry="8.5" fill="rgba(28,25,23,0.28)" />

      {/* bus body (separate from wheels for realistic idle suspension bob) */}
      <g data-story="bus-body">
        {/* subtle exhaust puff anchor */}
        <circle
          data-story="bus-puff-1"
          cx="-4"
          cy="98"
          r="5"
          fill="#e7e5e4"
          opacity="0"
        />
        <circle
          data-story="bus-puff-2"
          cx="-12"
          cy="93"
          r="7"
          fill="#f5f5f4"
          opacity="0"
        />

        {/* roof AC/vent pods */}
        <rect x="74" y="13" width="38" height="6" rx="3" fill="#d97706" />
        <rect x="166" y="13" width="38" height="6" rx="3" fill="#d97706" />

        {/* main yellow shell */}
        <path
          d="M16 32 Q16 18 32 18 H236 Q266 18 272 44 L276 74 Q282 78 282 90 V98 Q282 104 274 104 H22 Q12 104 12 94 Z"
          fill="#f59e0b"
          stroke="#92400e"
          strokeWidth="2"
        />
        {/* roof highlight */}
        <path
          d="M32 22 H234 Q256 22 263 37 H24 Q24 22 32 22 Z"
          fill="#fbbf24"
          opacity="0.7"
        />

        {/* classic maroon school belt */}
        <rect x="12" y="64" width="270" height="10" fill="#7f1d1d" />
        <rect x="12" y="74" width="270" height="2.2" fill="#fde68a" />

        {/* passenger windows */}
        {[28, 72, 116, 160].map((wx) => (
          <g key={wx}>
            <rect
              x={wx}
              y="32"
              width="36"
              height="26"
              rx="4"
              fill="#e0f2fe"
              stroke="#78350f"
              strokeWidth="1.4"
            />
            {/* diagonal soft sky glare */}
            <path
              d={`M${wx + 6} 56 L${wx + 16} 34 H${wx + 22} L${wx + 12} 56 Z`}
              fill="#ffffff"
              opacity="0.45"
            />
          </g>
        ))}

        {/* folding entry door near front */}
        <rect
          x="204"
          y="32"
          width="24"
          height="66"
          rx="3"
          fill="#450a0a"
          stroke="#78350f"
          strokeWidth="1.4"
        />
        <rect x="207" y="36" width="8" height="22" rx="2" fill="#bae6fd" />
        <rect x="217" y="36" width="8" height="22" rx="2" fill="#bae6fd" />
        <rect x="206" y="64" width="20" height="30" rx="1.5" fill="#7f1d1d" />

        {/* front windshield + driver silhouette */}
        <path
          d="M236 32 H256 Q266 32 269 50 L270 59 H236 Z"
          fill="#bae6fd"
          stroke="#78350f"
          strokeWidth="1.4"
        />
        {/* driver head & cap */}
        <circle cx="249" cy="48" r="5" fill="#334155" />
        <path d="M242 59 Q249 52 257 59 Z" fill="#1e293b" />
        <path d="M244 45 H256" stroke="#7f1d1d" strokeWidth="2.5" strokeLinecap="round" />

        {/* school lettering */}
        <text
          x="110"
          y="71.6"
          textAnchor="middle"
          fill="#fef3c7"
          fontSize="7.4"
          fontWeight="800"
          letterSpacing="1.1"
          fontFamily="system-ui, sans-serif"
        >
          S.N. PUBLIC SCHOOL
        </text>
        <text
          x="110"
          y="90"
          textAnchor="middle"
          fill="#450a0a"
          fontSize="7.2"
          fontWeight="800"
          letterSpacing="1.4"
          fontFamily="system-ui, sans-serif"
        >
          MIRZAPUR • ON DUTY
        </text>

        {/* front bumper */}
        <rect x="268" y="96" width="17" height="8" rx="3" fill="#292524" />
        {/* rear bumper */}
        <rect x="8" y="96" width="12" height="8" rx="3" fill="#292524" />

        {/* blinking headlights & amber hazard indicator */}
        <circle
          cx="278"
          cy="86"
          r="4.5"
          fill="#fef08a"
          stroke="#b45309"
          strokeWidth="1"
          className="story-blink"
        />
        {/* subtle light beam cone */}
        <polygon
          points="282,84 328,74 328,99 282,89"
          fill="rgba(254,240,138,0.22)"
          className="story-blink"
        />
        {/* rear indicator */}
        <circle
          cx="14"
          cy="86"
          r="3.2"
          fill="#ef4444"
          className="story-blink"
          style={{ animationDelay: "0.7s" }}
        />
      </g>

      {/* front & rear wheels */}
      {[68, 224].map((wx) => (
        <g key={wx} data-story="bus-wheel">
          <circle cx={wx} cy="103" r="16.5" fill="#1c1917" />
          <circle cx={wx} cy="103" r="12.5" fill="#292524" />
          <circle cx={wx} cy="103" r="7.2" fill="#e7e5e4" />
          <circle cx={wx} cy="103" r="3" fill="#7f1d1d" />
          {[0, 90, 180, 270].map((ang) => (
            <circle
              key={ang}
              cx={wx + Math.cos((ang * Math.PI) / 180) * 5.1}
              cy={103 + Math.sin((ang * Math.PI) / 180) * 5.1}
              r="0.9"
              fill="#44403c"
            />
          ))}
        </g>
      ))}
    </g>
  );
}
