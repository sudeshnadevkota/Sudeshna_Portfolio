// Chunky poster lettering: each letter gets its own tilt, size and height.
const tilt = [-6, 3, -3, 5, -4, 2, -5, 6]
const drop = [0.02, -0.05, 0.03, -0.04, 0.04, -0.03, 0.03, -0.04]
const size = [1.16, 0.96, 1, 0.94, 1.02, 0.96, 1, 1.1]

export default function Lettering({ text }) {
  return (
    <span className="lettering" role="text" aria-label={text}>
      {[...text].map((c, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ transform: `translateY(${drop[i % 8]}em) rotate(${tilt[i % 8]}deg)`, fontSize: `${size[i % 8]}em`, zIndex: 20 - i, animationDelay: `${0.25 + i * 0.07}s` }}
        >
          {c}
        </span>
      ))}
    </span>
  )
}
