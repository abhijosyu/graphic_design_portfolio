// Chrome four-point star, the same motif used on the season recap slides.
let n = 0

export default function Sparkle({ className = '', size = 64 }) {
  const id = `chrome-${n++}`
  return (
    <svg className={`sparkle ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".35" stopColor="#a9a6ad" />
          <stop offset=".55" stopColor="#f6f5f8" />
          <stop offset=".8" stopColor="#5d5a63" />
          <stop offset="1" stopColor="#d9d7dc" />
        </linearGradient>
      </defs>
      <path
        d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0Z"
        fill={`url(#${id})`}
        stroke="rgba(0,0,0,.25)"
        strokeWidth=".6"
      />
    </svg>
  )
}
