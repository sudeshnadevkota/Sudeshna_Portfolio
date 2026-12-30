// Marks anything with a data-in attribute when it scrolls into view.
// The animations themselves are in index.css, under "Animations".
export function startMotion() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  document.documentElement.classList.add('motion')
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      e.target.setAttribute('data-in', 'yes')
      seen.unobserve(e.target)
    }
  }, { threshold: 0.2 })
  document.querySelectorAll('[data-in]').forEach((el) => seen.observe(el))
  return () => seen.disconnect()
}
