import { builds } from '../data.js'

const line = { stroke: '#1d0d14', strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' }

const drawings = {
  website: (
    <g {...line}>
      <path d="M20 24H220V156H20Z" fill="#fff6f3" />
      <path d="M20 24H220V54H20Z" fill="#d42e63" />
      <path d="M36 39h.1M52 39h.1M68 39h.1" stroke="#fff6f3" strokeWidth="9" />
      <path d="M38 72H118V136H38Z" fill="#f7b32b" />
      <path d="M38 124L66 96L84 114L98 100L118 120V136H38Z" fill="#4a1d38" />
      <path d="M136 76H200M136 94H184" fill="none" />
      <path d="M136 114H188V136H136Z" fill="#d42e63" />
      <path d="M196 124L234 140L217 147L210 165Z" fill="#fff6f3" />
    </g>
  ),
  system: (
    <g {...line}>
      <path d="M20 24H220V156H20Z" fill="#4a1d38" />
      <path d="M36 40H84V140H36Z" fill="#fbdcd8" />
      <path d="M46 58H74M46 76H74M46 94H66" fill="none" />
      <path d="M100 40H204V88H100Z" fill="#fff6f3" />
      <path d="M114 78V66M134 78V54M154 78V62M174 78V50M190 78V58" stroke="#d42e63" strokeWidth="9" fill="none" />
      <path d="M100 102H146V140H100ZM158 102H204V140H158Z" fill="#f7b32b" />
      <path d="M112 122L120 130L134 114M170 122L178 130L192 114" fill="none" />
    </g>
  ),
  api: (
    <g {...line}>
      <path d="M72 52C110 52 96 90 120 90M72 130C110 130 96 90 120 90M150 90H176" fill="none" />
      {[52, 130].map((y) => (
        <g key={y}>
          <path d={`M16 ${y - 20}V${y + 14}Q44 ${y + 32} 72 ${y + 14}V${y - 20}Z`} fill="#f7b32b" />
          <ellipse cx="44" cy={y - 20} rx="28" ry="10" fill="#fff6f3" />
        </g>
      ))}
      <path d="M126 58L156 74V106L126 122L96 106V74Z" fill="#d42e63" />
      <path d="M118 80L108 90L118 100M134 80L144 90L134 100" fill="none" stroke="#fff6f3" />
      <path d="M176 36H228V146H176Z" fill="#4a1d38" />
      <path d="M185 50H219V128H185Z" fill="#fff6f3" />
      <path d="M193 66H211M193 82H211M193 98H204" fill="none" strokeWidth="4" />
    </g>
  ),
}

export default function Build() {
  return (
    <section className="build" id="build">
      <div className="wrap">
        <h2>What I build</h2>
        <div className="build-list">
          {builds.map((b) => (
            <div key={b.name} data-in="">
              <svg viewBox="0 0 240 176" aria-hidden="true">{drawings[b.art]}</svg>
              <h3>{b.name}</h3>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
