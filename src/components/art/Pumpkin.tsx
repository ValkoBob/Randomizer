const mirror = (d: string) => <path d={d} transform="translate(200 0) scale(-1 1)" />;

const FACES = [
  { eye: 'M56 86 L76 56 L91 88 Q73 94 56 86 Z', rest: 'M100 92 l-8 15 h16 Z M44 110 Q58 119 72 121 v12 h14 v-10 Q100 125 114 123 v10 h14 v-12 Q142 119 156 110 Q150 146 120 154 v-12 h-15 v14 Q60 158 44 110 Z' },
  { eye: 'M50 62 L92 82 Q88 98 70 95 Q53 90 50 62 Z', rest: 'M48 118 L63 126 L76 115 L88 128 L100 116 L112 128 L124 115 L137 126 L152 118 L141 143 L125 134 L112 149 L100 137 L88 149 L75 134 L59 143 Z' },
  { eye: 'M56 76 a17 19 0 1 0 34 0 a17 19 0 1 0 -34 0 Z', rest: 'M100 96 l-6 11 h12 Z M78 133 a22 18 0 1 0 44 0 a22 18 0 1 0 -44 0 Z' },
  { eye: 'M52 88 Q70 48 90 86 Q71 73 52 88 Z', rest: 'M46 106 Q72 124 92 126 v13 h15 v-13 Q130 124 154 106 Q146 158 100 158 Q54 158 46 106 Z' },
];

/** Gradients shared by every pumpkin on the page; render once next to them. */
export function PumpkinDefs() {
  return (
    <defs>
      <radialGradient id="pk-lobe" cx="0.42" cy="0.24" r="0.85">
        <stop offset="0" stopColor="#ffab4a" />
        <stop offset="0.45" stopColor="#e8731a" />
        <stop offset="1" stopColor="#84300a" />
      </radialGradient>
      <radialGradient id="pk-lobe-side" cx="0.5" cy="0.25" r="0.9">
        <stop offset="0" stopColor="#e27a20" />
        <stop offset="0.55" stopColor="#b24a0e" />
        <stop offset="1" stopColor="#541c06" />
      </radialGradient>
      <radialGradient id="pk-flame" cx="0.5" cy="0.72" r="0.75">
        <stop offset="0" stopColor="#fffbd0" />
        <stop offset="0.45" stopColor="#ffd34a" />
        <stop offset="1" stopColor="#ff8a10" />
      </radialGradient>
      <linearGradient id="pk-stem" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8f9a48" />
        <stop offset="1" stopColor="#37401a" />
      </linearGradient>
    </defs>
  );
}

/** A carved pumpkin on a 200×180 canvas. The glow (`pk-lit`) and the dead face (`pk-dark`) are swapped by CSS. */
export function Pumpkin({ face }: { face: number }) {
  const { eye, rest } = FACES[face % FACES.length];
  const carving = (
    <>
      <path d={eye} />
      {mirror(eye)}
      <path d={rest} />
    </>
  );
  return (
    <g>
      <ellipse cx="100" cy="170" rx="82" ry="8" fill="#000" opacity="0.4" />
      <path d="M94 42 Q96 22 82 10 L98 3 Q114 18 110 42 Z" fill="url(#pk-stem)" stroke="#262c10" strokeWidth="1.5" />
      <path d="M108 26 Q132 8 146 22 Q156 34 142 38" fill="none" stroke="#5f6a2a" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="42" cy="106" rx="37" ry="55" fill="url(#pk-lobe-side)" />
      <ellipse cx="158" cy="106" rx="37" ry="55" fill="url(#pk-lobe-side)" />
      <ellipse cx="67" cy="104" rx="40" ry="64" fill="url(#pk-lobe)" />
      <ellipse cx="133" cy="104" rx="40" ry="64" fill="url(#pk-lobe)" />
      <ellipse cx="100" cy="104" rx="37" ry="67" fill="url(#pk-lobe)" />
      <path d="M100 38 Q84 40 78 52 M100 38 Q116 40 122 52 M100 38 Q66 36 52 58 M100 38 Q134 36 148 58" fill="none" stroke="#6b260a" strokeWidth="2" opacity="0.55" />
      <path d="M58 50 Q42 66 38 92" fill="none" stroke="#ffd08a" strokeWidth="5" strokeLinecap="round" opacity="0.35" />
      <g className="pk-dark" fill="#240b05" stroke="#6b260a" strokeWidth="4" strokeLinejoin="round">
        {carving}
      </g>
      <g className="pk-lit" fill="url(#pk-flame)" stroke="#a5400a" strokeWidth="3" strokeLinejoin="round">
        {carving}
      </g>
    </g>
  );
}
