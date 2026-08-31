import { useEffect, useState } from 'react'

export function useSectionCursor() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sectionIds = ['home', 'sagonut', 'neuronova', 'ingredients', 'about', 'find-us', 'reviews', 'contact']
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -40% 0px' }
    )

    sections.forEach((sec) => observer.observe(sec))

    return () => observer.disconnect()
  }, [])

  let dotColor = 'var(--color-ink)'
  if (activeSection === 'sagonut') {
    dotColor = 'var(--color-coral)'
  } else if (activeSection === 'neuronova') {
    dotColor = 'var(--color-menthol)'
  } else if (activeSection === 'about' || activeSection === 'reviews') {
    dotColor = 'var(--color-violet)'
  }

  return { activeSection, dotColor }
}

export default useSectionCursor
