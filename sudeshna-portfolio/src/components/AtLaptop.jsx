import { photos } from '../data.js'

// The portrait with a laptop drawn in front of it.
export default function AtLaptop() {
  return (
    <div className="desk">
      <img src={photos.portrait.src} alt="" width="1000" height="1000" loading="lazy" />
      <svg viewBox="0 0 1000 400" aria-hidden="true">
        <defs>
          <linearGradient id="lid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff3ea" />
            <stop offset=".5" stopColor="#ecd6d3" />
            <stop offset="1" stopColor="#cfaeb4" />
          </linearGradient>
        </defs>
        <g stroke="#3a1c1c" strokeWidth="5" strokeLinejoin="round">
          <path d="M150 34Q152 12 176 12H824Q848 12 850 34L884 350H116Z" fill="url(#lid)" />
          <path d="M40 350H960V366Q956 390 926 390H74Q44 390 40 366Z" fill="#b98f98" />
        </g>
        <path d="M168 40Q170 28 184 28H520L330 338H136Z" fill="#fff" opacity=".28" />
        <path d="M44 356H956" stroke="#ecd6d3" strokeWidth="6" />
        <path d="M430 352H570Q566 368 548 368H452Q434 368 430 352Z" fill="#8c5f6c" />
        <path className="glow" d="M500 104Q510 176 584 186Q510 196 500 268Q490 196 416 186Q490 176 500 104Z" fill="#d42e63" stroke="#3a1c1c" strokeWidth="5" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
