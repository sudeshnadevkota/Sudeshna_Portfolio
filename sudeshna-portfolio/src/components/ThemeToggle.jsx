import { useState } from 'react'
import { savedNight, switchTheme } from '../theme.js'

export default function ThemeToggle() {
  const [night, setNight] = useState(savedNight)
  return (
    <button
      className="theme"
      type="button"
      aria-label={night ? 'Switch to day' : 'Switch to night'}
      title={night ? 'Switch to day' : 'Switch to night'}
      onClick={(e) => switchTheme(!night, e.currentTarget, () => setNight(!night))}
    >
      {/* the disc turns: sun on one side, moon on the other */}
      <svg viewBox="0 0 100 200" aria-hidden="true">
        <g className="sun">
          <path d="M50 8V20M50 80V92M8 50H20M80 50H92M20 20L29 29M71 71L80 80M80 20L71 29M29 71L20 80" />
          <circle cx="50" cy="50" r="19" />
        </g>
        <path className="moon" d="M64 176A34 34 0 1 1 58 116A27 27 0 0 0 64 176Z" />
      </svg>
    </button>
  )
}
