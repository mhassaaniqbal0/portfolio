const donors = [
  { g: "O+", x: 200, y: 166, ring: 1, ok: true },
  { g: "A−", x: 122, y: 142, ring: 1, ok: false },
  { g: "B−", x: 96, y: 98, ring: 2, ok: true },
  { g: "AB+", x: 236, y: 118, ring: 2, ok: false },
  { g: "B+", x: 146, y: 222, ring: 2, ok: true },
  { g: "A+", x: 268, y: 66, ring: 3, ok: false },
  { g: "O−", x: 46, y: 206, ring: 3, ok: true },
];

function Defs({ id }: { id: string }) {
  const stops = { red: ["#ff7a63", "#ff3a24", "#b81503"], dark: ["#4a505f", "#262a34", "#15171e"], amber: ["#ffc65c", "#ff9d0a", "#c26a00"], ivory: ["#ffffff", "#f3efe6", "#c9c3b4"] };
  return (
    <defs>
      {Object.entries(stops).map(([name, colors]) => (
        <linearGradient key={name} id={`${id}-${name}`} x1="0" y1="0" x2="0" y2="1">
          {colors.map((c, i) => <stop key={c} offset={[0, 0.35, 1][i]} stopColor={c} />)}
        </linearGradient>
      ))}
      <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".85" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
    </defs>
  );
}

// A keycap seen from the front: a skirt, a glossy face and a bright top edge.
function Key({ id, x, y, w, h, tone = "dark" }: { id: string; x: number; y: number; w: number; h: number; tone?: string }) {
  return (
    <>
      <rect x={x} y={y + 5} width={w} height={h} rx="10" fill={tone === "dark" ? "#050609" : "#8a4b00"} />
      <rect x={x} y={y} width={w} height={h} rx="10" fill={`url(#${id}-${tone})`} />
      <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx="9" fill="none" stroke={`url(#${id}-shine)`} strokeWidth="1.5" />
    </>
  );
}

export function DonorSearch() {
  const id = "donor";
  return (
    <figure className="panel flex h-full flex-col">
      <svg viewBox="0 0 320 290" className="max-h-[400px] w-full grow" role="img" aria-label="A search circle widens around a hospital and only compatible donors light up">
        <Defs id={id} />
        {[134, 90, 50].map((r, i) => (
          <g key={r}>
            <circle cx="160" cy="146" r={r} className="ring-base" />
            <circle cx="160" cy="146" r={r} className={`ring ring-${3 - i}`} />
          </g>
        ))}
        {[50, 90, 134].map((r, i) => (
          <text key={r} x="160" y={146 - r + 16} textAnchor="middle" className="fill-second text-[11px]">{[5, 10, 25][i]} km</text>
        ))}
        {donors.map((d) => (
          <g key={d.g}>
            <circle cx={d.x} cy={d.y + 3} r="16" fill="#050609" />
            <circle cx={d.x} cy={d.y} r="16" fill={`url(#${id}-dark)`} stroke="#5a6070" />
            {d.ok && (
              <g className={`found found-${d.ring}`}>
                <circle cx={d.x} cy={d.y} r="16" fill={`url(#${id}-red)`} />
                <ellipse cx={d.x} cy={d.y - 9} rx="9" ry="4.5" fill={`url(#${id}-shine)`} />
              </g>
            )}
            <text x={d.x} y={d.y + 4.5} textAnchor="middle" className={`text-[12px] font-semibold ${d.ok ? "fill-text" : "fill-muted"}`}>{d.g}</text>
          </g>
        ))}
        <rect x="145" y="134" width="30" height="30" rx="8" fill="#8f8979" />
        <rect x="145" y="130" width="30" height="30" rx="8" fill={`url(#${id}-ivory)`} />
        <path d="M160 137 v16 M152 145 h16" stroke="#e52410" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
      <figcaption className="border-t border-line px-5 py-4 text-sm text-second">
        A B+ request goes out. Only donors who can give to B+ light up
      </figcaption>
    </figure>
  );
}

export function PriceMatch() {
  const id = "price";
  const wires = [
    "M160 58 V74 Q160 86 148 86 H92 Q80 86 80 98 V112",
    "M160 58 V74 Q160 86 172 86 H228 Q240 86 240 98 V112",
    "M80 156 V166 Q80 178 92 178 H148 Q160 178 160 190 V202",
    "M240 156 V166 Q240 178 228 178 H172 Q160 178 160 190 V202",
  ];
  return (
    <figure className="panel flex h-full flex-col">
      <svg viewBox="0 0 320 290" className="max-h-[400px] w-full grow" role="img" aria-label="One search goes to two stores and comes back as one matched product with two prices">
        <Defs id={id} />
        {wires.map((d) => (
          <g key={d}>
            <path d={d} className="wire-base" />
            <path d={d} className="wire" pathLength="100" />
          </g>
        ))}
        <Key id={id} x={80} y={16} w={160} h={38} tone="amber" />
        <text x="160" y="40" textAnchor="middle" className="fill-bg text-[14px] font-semibold">iphone 15 128gb</text>
        {[["Shophive", 80], ["iShopping", 240]].map(([name, x]) => (
          <g key={name}>
            <Key id={id} x={Number(x) - 56} y={112} w={112} h={40} />
            <text x={x} y="137" textAnchor="middle" className="fill-text text-[14px] font-medium">{name}</text>
          </g>
        ))}
        <Key id={id} x={28} y={202} w={264} h={72} />
        <text x="46" y="231" className="fill-text text-[14px]">iShopping</text>
        <text x="46" y="259" className="fill-second text-[14px]">Shophive</text>
        <text x="274" y="231" textAnchor="end" className="fill-accent text-[15px] font-semibold tabular-nums">Rs 173,400</text>
        <text x="274" y="259" textAnchor="end" className="fill-text text-[15px] tabular-nums">Rs 329,999</text>
      </svg>
      <figcaption className="border-t border-line px-5 py-4 text-sm text-second">
        One search, two stores, one matched phone. Prices from 30 December 2026
      </figcaption>
    </figure>
  );
}
