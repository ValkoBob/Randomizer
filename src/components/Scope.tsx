/** Агент 007: a sniper scope sweeps the deck, looking for the right card. */
export function Scope() {
  return (
    <div className="scope">
      <div className="scope-sight">
        <svg viewBox="0 0 300 300">
          <defs>
            <radialGradient id="sc-lens">
              <stop offset="0.6" stopColor="#d8fff4" stopOpacity="0.04" />
              <stop offset="0.86" stopColor="#4fd0b8" stopOpacity="0.22" />
              <stop offset="1" stopColor="#02090b" stopOpacity="0.85" />
            </radialGradient>
          </defs>
          <circle cx="150" cy="150" r="128" fill="url(#sc-lens)" />
          <circle cx="150" cy="150" r="136" fill="none" stroke="#0a1114" strokeWidth="18" />
          <circle cx="150" cy="150" r="146" fill="none" stroke="#d3a54c" strokeWidth="2.5" />
          <circle cx="150" cy="150" r="127" fill="none" stroke="#d3a54c" strokeWidth="1.5" opacity="0.8" />
          <path d="M150 26 V118 M150 182 V274 M26 150 H118 M182 150 H274" stroke="#0a1114" strokeWidth="4" />
          <path d="M150 90 V210 M90 150 H210" stroke="#0a1114" strokeWidth="1.4" />
          <path d="M142 66 h16 M144 84 h12 M142 234 h16 M144 216 h12 M66 142 v16 M84 144 v12 M234 142 v16 M216 144 v12" stroke="#0a1114" strokeWidth="2.4" />
          <circle className="scope-dot" cx="150" cy="150" r="5" fill="#ff2b2b" />
          <path d="M64 92 Q92 50 140 44" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
        </svg>
      </div>
    </div>
  );
}
