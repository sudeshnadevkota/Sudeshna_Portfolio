const INK = '#1d0d14'
const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' }

function Travel() {
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
      <path d="M0 0H640V400H0Z" fill="#f7b32b" />
      <circle cx="470" cy="150" r="82" fill="#ffe3dd" {...line} />
      <g {...line}>
        <path d="M-20 330L130 130L215 235L330 70L470 260L545 180L670 330V420H-20Z" fill="#8c5a86" />
        <path d="M330 70L268 159L300 180L322 152L348 188L374 160L392 154Z" fill="#fff6f0" />
        <path d="M130 130L84 192L112 208L132 184L152 204L178 189Z" fill="#fff6f0" />
        <path d="M-20 350Q120 270 260 330T520 310T670 340V420H-20Z" fill="#4a1d38" />
      </g>
      {/* stupa */}
      <g {...line}>
        <path d="M66 352Q66 286 130 286Q194 286 194 352Z" fill="#fff6f0" />
        <path d="M108 262H152V288H108Z" fill="#f7b32b" />
        <path d="M112 262L130 206L148 262Z" fill="#f7b32b" />
        <path d="M46 352H214V376H46Z" fill="#fff6f0" />
      </g>
      <path d="M116 275q5-5 10 0M134 275q5-5 10 0" fill="none" stroke={INK} strokeWidth="3" />
      {/* prayer flags */}
      <path d="M130 206Q300 300 560 214" fill="none" stroke={INK} strokeWidth="3" />
      {[[178, 229], [230, 245], [284, 253], [338, 255], [392, 250], [446, 241], [500, 229]].map(([x, y], i) => (
        <path key={x} className="flutter" style={{ animationDelay: `${i * -0.35}s` }} d={`M${x} ${y}h28v30h-28Z`} fill={['#3f7fd0', '#fff6f0', '#d42e63', '#4f9d69', '#ffd65c'][i % 5]} stroke={INK} strokeWidth="3" />
      ))}
      {/* plane and its trail */}
      <g transform="translate(-50 6)">
        <path d="M30 96Q150 20 262 62" fill="none" stroke="#fff6f0" strokeWidth="6" strokeDasharray="4 16" strokeLinecap="round" className="trail" />
        <path className="plane" d="M270 74L372 24L334 104L314 78Z M314 78L372 24" fill="#fff6f0" {...line} />
      </g>
    </svg>
  )
}

function Portal() {
  return (
    <svg viewBox="0 0 480 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0 0H480V220H0Z" fill="#ec8f98" />
      <g {...line}>
        {/* two databases joined to one screen */}
        <path d="M108 74H176M108 152H176" fill="none" strokeWidth="13" />
        <path className="data" d="M108 74H176M108 152H176" fill="none" stroke="#f7b32b" strokeWidth="5" strokeDasharray="2 15" />
        {[74, 152].map((y) => (
          <g key={y}>
            <path d={`M36 ${y - 24}V${y + 20}Q72 ${y + 40} 108 ${y + 20}V${y - 24}Z`} fill="#f7b32b" />
            <ellipse cx="72" cy={y - 24} rx="36" ry="12" fill="#ffe3dd" />
          </g>
        ))}
        <path d="M176 34H376V166H176Z" fill="#fff6f0" />
        <path d="M156 166H396L412 188H140Z" fill="#8c5a86" />
        <path d="M194 54H262V104H194Z" fill="#d42e63" />
        <path d="M220 66L242 79L220 92Z" fill="#fff6f0" />
        <path d="M280 62H350M280 80H336M280 98H350M196 124H350M196 144H300" fill="none" />
        <path d="M370 76H446V204H370Z" fill="#4a1d38" />
        <path d="M382 92H434V182H382Z" fill="#ffe3dd" />
        <path d="M394 138L405 150L424 124" fill="none" />
      </g>
    </svg>
  )
}

function Library() {
  const books = [[40, 30, 120, '#d42e63'], [74, 38, 100, '#f7b32b'], [116, 26, 132, '#ffe3dd'], [146, 34, 110, '#ec8f98'], [270, 36, 126, '#f7b32b'], [310, 28, 104, '#ffe3dd'], [342, 40, 118, '#d42e63']]
  return (
    <svg viewBox="0 0 480 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0 0H480V220H0Z" fill="#8c5a86" />
      <g {...line}>
        {books.map(([x, w, h, c]) => (
          <g key={x}>
            <path d={`M${x} ${182 - h}h${w}v${h}h-${w}Z`} fill={c} />
            <path d={`M${x} ${200 - h}h${w}M${x} 164h${w}`} fill="none" strokeWidth="3" />
          </g>
        ))}
        <path className="book" d="M196 182L222 70L254 78L228 190Z" fill="#fff6f0" />
        {/* e-reader */}
        <path d="M392 62H456V182H392Z" fill="#1d0d14" />
        <path d="M402 74H446V160H402Z" fill="#fff6f0" />
        <path d="M410 90H438M410 104H438M410 118H430" fill="none" strokeWidth="4" />
        <path d="M-10 182H490V202H-10Z" fill="#f7b32b" />
      </g>
    </svg>
  )
}

function Jobs() {
  const cards = [[40, 40, '#fff6f0', -3], [208, 34, '#ffe3dd', 2], [40, 158, '#ffe3dd', 2], [208, 160, '#fff6f0', -2]]
  return (
    <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0 0H640V300H0Z" fill="#d42e63" />
      <g {...line}>
        {/* notices on a board */}
        {cards.map(([x, y, c, turn], i) => (
          <g key={i} transform={`rotate(${turn} ${x + 72} ${y + 48})`}>
            <path d={`M${x} ${y}h144v98h-144Z`} fill={c} />
            <path d={`M${x + 16} ${y + 24}h32v30h-32Z`} fill={i % 3 ? '#f7b32b' : '#8c5a86'} />
            <path d={`M${x + 62} ${y + 30}h62M${x + 62} ${y + 48}h40M${x + 16} ${y + 76}h108`} fill="none" />
            <circle cx={x + 72} cy={y + 2} r="7" fill="#f7b32b" strokeWidth="4" />
          </g>
        ))}
        {/* briefcase */}
        <path d="M468 120V96Q468 82 482 82H538Q552 82 552 96V120" fill="none" strokeWidth="13" />
        <path d="M410 120H610V250H410Z" fill="#f7b32b" />
        <path d="M410 120H610V172Q560 196 510 196Q460 196 410 172Z" fill="#ffd065" />
        <path d="M494 182H526V212H494Z" fill="#fff6f0" />
        {/* magnifying glass */}
        <g className="search">
        <path d="M392 216L428 262" stroke="#1d0d14" strokeWidth="17" />
        <circle cx="362" cy="178" r="46" fill="#fff6f0" fillOpacity=".72" />
        <path d="M338 180L356 198L388 160" fill="none" stroke="#d42e63" strokeWidth="9" />
        </g>
      </g>
    </svg>
  )
}

const art = { travel: Travel, portal: Portal, library: Library, jobs: Jobs }

export default function ProjectArt({ name }) {
  const Art = art[name]
  return Art ? <Art /> : null
}
