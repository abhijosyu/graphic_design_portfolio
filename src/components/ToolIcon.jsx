// Chrome video-editing tool icons (play, cut, clapperboard, playhead),
// in the same chrome finish as the recap slides.
let n = 0

const shapes = {
  play: (fill) => (
    <path d="M28 14 Q22 11 22 18 L22 82 Q22 89 28 86 L84 55 Q90 50 84 45 Z" fill={fill} stroke="rgba(0,0,0,.3)" strokeWidth="1.2" />
  ),
  cut: (fill) => (
    <g fill="none" strokeLinecap="round">
      <g stroke="rgba(0,0,0,.35)" strokeWidth="14">
        <path d="M36 62 L74 8" /><path d="M64 62 L26 8" />
        <circle cx="27" cy="76" r="13" /><circle cx="73" cy="76" r="13" />
      </g>
      <g stroke={fill} strokeWidth="11">
        <path d="M36 62 L74 8" /><path d="M64 62 L26 8" />
        <circle cx="27" cy="76" r="13" /><circle cx="73" cy="76" r="13" />
      </g>
    </g>
  ),
  clapper: (fill) => (
    <g stroke="rgba(0,0,0,.3)" strokeWidth="1.2">
      <rect x="10" y="42" width="80" height="48" rx="5" fill={fill} />
      <path d="M8 26 L86 10 L90 28 L12 44 Z" fill={fill} />
      <path d="M24 24 L36 38 M44 20 L56 34 M64 16 L76 30" stroke="#2a0f3d" strokeWidth="6" />
      <path d="M10 52 H90" stroke="#2a0f3d" strokeWidth="5" />
    </g>
  ),
  playhead: (fill) => (
    <g stroke="rgba(0,0,0,.3)" strokeWidth="1.2">
      <path d="M26 6 H74 Q80 6 80 12 V30 L50 52 L20 30 V12 Q20 6 26 6 Z" fill={fill} />
      <rect x="46" y="48" width="8" height="48" rx="3" fill={fill} />
    </g>
  ),
}

export default function ToolIcon({ kind = 'play', className = '', size = 64 }) {
  const id = `chrome-${n++}`
  return (
    <svg className={`tool ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".35" stopColor="#a9a6ad" />
          <stop offset=".55" stopColor="#f6f5f8" />
          <stop offset=".8" stopColor="#5d5a63" />
          <stop offset="1" stopColor="#d9d7dc" />
        </linearGradient>
      </defs>
      {shapes[kind](`url(#${id})`)}
    </svg>
  )
}
