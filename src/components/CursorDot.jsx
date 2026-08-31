import React, { useEffect, useRef, useState } from 'react'
import { useSectionCursor } from '../hooks/useSectionCursor'

export function CursorDot() {
  const { dotColor } = useSectionCursor()
  const dotRef = useRef(null)
  const [isPointerFine, setIsPointerFine] = useState(false)

  const posRef = useRef({
    targetX: -100,
    targetY: -100,
    currentX: -100,
    currentY: -100,
  })

  useEffect(() => {
    // Check if device uses fine pointer (mouse)
    const media = window.matchMedia('(pointer: fine)')
    setIsPointerFine(media.matches)

    const handleMediaChange = (e) => setIsPointerFine(e.matches)
    media.addEventListener('change', handleMediaChange)

    if (!media.matches) return

    const handleMouseMove = (e) => {
      posRef.current.targetX = e.clientX
      posRef.current.targetY = e.clientY
    }

    window.addEventListener('mousemove', handleMouseMove)

    let animationFrameId
    const render = () => {
      const pos = posRef.current
      pos.currentX += (pos.targetX - pos.currentX) * 0.15
      pos.currentY += (pos.targetY - pos.currentY) * 0.15

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.currentX - 9}px, ${pos.currentY - 9}px, 0)`
      }

      animationFrameId = requestAnimationFrame(render)
    }

    animationFrameId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationFrameId)
      media.removeEventListener('change', handleMediaChange)
    }
  }, [])

  if (!isPointerFine) return null

  return (
    <div
      ref={dotRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '18px',
        height: '18px',
        borderRadius: '50%',
        backgroundColor: dotColor,
        pointerEvents: 'none',
        zIndex: 2000,
        transition: 'background 0.3s ease, opacity 0.3s ease',
        willChange: 'transform',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      }}
    />
  )
}

export default CursorDot
