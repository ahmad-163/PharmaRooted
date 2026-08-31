import { useEffect, useRef } from 'react'

export function useMagnetic(maxDisplacement = 8) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const distanceX = e.clientX - centerX
      const distanceY = e.clientY - centerY

      // Clamp displacement
      const moveX = Math.max(Math.min(distanceX * 0.25, maxDisplacement), -maxDisplacement)
      const moveY = Math.max(Math.min(distanceY * 0.25, maxDisplacement), -maxDisplacement)

      el.style.transition = 'transform 0.1s ease-out'
      el.style.transform = `translate(${moveX}px, ${moveY}px)`
    }

    const handleMouseLeave = () => {
      el.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
      el.style.transform = 'translate(0px, 0px)'
    }

    el.addEventListener('mousemove', handleMouseMove)
    el.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      el.removeEventListener('mousemove', handleMouseMove)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [maxDisplacement])

  return ref
}

export default useMagnetic
