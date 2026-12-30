import { flushSync } from 'react-dom'

// Day is the default. The visitor's choice is remembered in their browser.
export function savedNight() {
  try { return localStorage.getItem('theme') === 'night' } catch { return false }
}

export function showTheme(night) {
  document.documentElement.classList.toggle('night', night)
}

// Changes the theme in a circle that grows from the button.
export function switchTheme(night, button, update) {
  const change = () => {
    showTheme(night)
    flushSync(update)
  }
  try { localStorage.setItem('theme', night ? 'night' : 'day') } catch { /* not remembered, still works */ }

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || calm) return change()

  const r = button.getBoundingClientRect()
  const x = r.left + r.width / 2
  const y = r.top + r.height / 2
  const size = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document.startViewTransition(change).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${size}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
    )
  }).catch(() => {})
}
