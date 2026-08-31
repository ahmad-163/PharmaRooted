import React, { useMemo, useState, useEffect } from 'react'
import { useReveal } from '../hooks/useReveal'
import { useMagnetic } from '../hooks/useMagnetic'

export function Hero() {
  const { ref: heroRef, isVisible } = useReveal(0.1)
  const magneticCoralRef = useMagnetic(8)
  const magneticMentholRef = useMagnetic(8)

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHoverable, setIsHoverable] = useState(false)

  useEffect(() => {
    const hoverMedia = window.matchMedia('(hover: hover)')
    setIsHoverable(hoverMedia.matches)

    const handleMediaChange = (e) => setIsHoverable(e.matches)
    hoverMedia.addEventListener('change', handleMediaChange)

    if (!hoverMedia.matches) return

    const handleMouseMove = (e) => {
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      setMousePos({
        x: e.clientX - centerX,
        y: e.clientY - centerY,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      hoverMedia.removeEventListener('change', handleMediaChange)
    }
  }, [])

  // Realistic Effervescent Bubbles (24 desktop / 12 mobile)
  const bubbles = useMemo(() => {
    const colors = [
      'rgba(232, 103, 79, 0.3)',  // coral tint
      'rgba(62, 126, 166, 0.3)',  // menthol tint
      'rgba(139, 133, 196, 0.3)', // violet tint
    ]

    return Array.from({ length: 24 }).map((_, i) => {
      const size = Math.floor(Math.random() * 17) + 6 // 6px to 22px
      const left = Math.floor(Math.random() * 90) + 5 // 5% to 95%
      const top = Math.floor(Math.random() * 75) + 15 // 15% to 90%
      const colorTint = colors[i % colors.length]
      const duration = (Math.random() * 6 + 8).toFixed(2) // 8s to 14s
      const delay = (Math.random() * 5).toFixed(2) // 0s to 5s
      const isPop = i % 3 === 0 // 1/3 of bubbles pop
      const isBlur = size < 12 // smaller ones blurred

      return {
        id: i,
        size,
        left,
        top,
        colorTint,
        duration,
        delay,
        isPop,
        isBlur,
        isMobileHidden: i >= 12,
      }
    })
  }, [])

  return (
    <section
      id="home"
      ref={heroRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        paddingTop: '8.5rem',
        paddingBottom: '4rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-bg)',
        overflow: 'hidden',
      }}
    >
      {/* 1. Realistic Effervescent Bubble Field (z-index: 0) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        {bubbles.map((b) => (
          <div
            key={b.id}
            className={`effervescent-bubble ${b.isMobileHidden ? 'd-none d-md-block' : ''}`}
            style={{
              position: 'absolute',
              width: `${b.size}px`,
              height: `${b.size}px`,
              borderRadius: '50%',
              left: `${b.left}%`,
              top: `${b.top}%`,
              background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.25) 20%, ${b.colorTint} 65%, transparent 100%)`,
              border: '1px solid rgba(255, 255, 255, 0.45)',
              boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.6)',
              filter: b.isBlur ? 'blur(1px)' : 'none',
              animation: `${b.isPop ? 'bubbleRiseWobblePop' : 'bubbleRiseWobble'} ${b.duration}s ease-in-out ${b.delay}s infinite`,
            }}
          >
            {/* Small Specular Highlight Dot */}
            <div
              style={{
                position: 'absolute',
                top: '15%',
                left: '20%',
                width: '30%',
                height: '25%',
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                opacity: 0.75,
              }}
            />
          </div>
        ))}
      </div>

      {/* 2. Featured Floating Products integrated in scene (Desktop: z-index 1, Parallax) */}
      <div
        className="d-none d-md-block"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        {/* SagoNut-EF Floating Shot — Lower-Left Quadrant */}
        <div
          style={{
            position: 'absolute',
            left: '6%',
            bottom: '14%',
            width: '180px',
            transform: `rotate(-8deg) translate3d(${isHoverable ? mousePos.x * 0.02 : 0}px, ${isHoverable ? mousePos.y * 0.02 : 0}px, 0)`,
            transition: isHoverable ? 'transform 0.15s ease-out' : 'none',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(232, 103, 79, 0.25)',
            border: '2px solid rgba(255, 255, 255, 0.6)',
          }}
        >
          <img
            src="/sagonut-product.png"
            alt="SagoNut-EF Supplement"
            style={{
              width: '100%',
              height: '140px',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        {/* NeuroNova Floating Shot — Mid-Right Quadrant */}
        <div
          style={{
            position: 'absolute',
            right: '6%',
            top: '24%',
            width: '140px',
            transform: `rotate(6deg) translate3d(${isHoverable ? mousePos.x * 0.035 : 0}px, ${isHoverable ? mousePos.y * 0.035 : 0}px, 0)`,
            transition: isHoverable ? 'transform 0.15s ease-out' : 'none',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(62, 126, 166, 0.25)',
            border: '2px solid rgba(255, 255, 255, 0.6)',
          }}
        >
          <img
            src="/neuronova-product.png"
            alt="NeuroNova Nasal Stick"
            style={{
              width: '100%',
              height: '110px',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>
      </div>

      {/* 3. Hero Central Content Anchor (z-index: 2) */}
      <div
        className="custom-container"
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '720px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Headline (Display Italic, No Eyebrow as requested in Section 3) */}
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(2.6rem, 6vw, 4.6rem)',
            lineHeight: 1.1,
            color: 'var(--color-ink)',
            marginBottom: '1.5rem',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
            transitionDelay: '90ms',
          }}
        >
          Rooted in nature. Dissolved into ritual.
        </h1>

        {/* Subhead */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.1rem',
            lineHeight: 1.6,
            color: 'rgba(22, 50, 68, 0.75)',
            maxWidth: '520px',
            margin: '0 auto 2.5rem auto',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
            transitionDelay: '180ms',
          }}
        >
          Effervescent nutrition and calming botanicals — two formulas, made close to home.
        </p>

        {/* CTA Pills */}
        <div
          className="d-flex flex-column flex-sm-row gap-3 w-100 justify-content-center align-items-center mb-4"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
            transitionDelay: '270ms',
          }}
        >
          <a
            ref={magneticCoralRef}
            href="#sagonut"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'var(--color-coral)',
              color: '#ffffff',
              borderRadius: '999px',
              padding: '0.85rem 2.2rem',
              fontSize: '1rem',
              fontWeight: 500,
              textDecoration: 'none',
              boxShadow: '0 8px 32px rgba(232, 103, 79, 0.25)',
              whiteSpace: 'nowrap',
              width: '100%',
              maxWidth: '240px',
            }}
          >
            Explore SagoNut-EF
          </a>

          <a
            ref={magneticMentholRef}
            href="#neuronova"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'var(--color-menthol)',
              color: '#ffffff',
              borderRadius: '999px',
              padding: '0.85rem 2.2rem',
              fontSize: '1rem',
              fontWeight: 500,
              textDecoration: 'none',
              boxShadow: '0 8px 32px rgba(62, 126, 166, 0.25)',
              whiteSpace: 'nowrap',
              width: '100%',
              maxWidth: '240px',
            }}
          >
            Explore NeuroNova
          </a>
        </div>

        {/* Mobile Static Product Row (Simple static row beneath buttons on mobile) */}
        <div
          className="d-flex d-md-none justify-content-center gap-3 mb-4 w-100"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.7s ease 0.35s',
          }}
        >
          <img
            src="/sagonut-product.png"
            alt="SagoNut-EF"
            style={{
              width: '110px',
              height: '80px',
              objectFit: 'cover',
              borderRadius: '12px',
              boxShadow: '0 8px 20px rgba(232, 103, 79, 0.2)',
            }}
          />
          <img
            src="/neuronova-product.png"
            alt="NeuroNova"
            style={{
              width: '110px',
              height: '80px',
              objectFit: 'cover',
              borderRadius: '12px',
              boxShadow: '0 8px 20px rgba(62, 126, 166, 0.2)',
            }}
          />
        </div>

        {/* Scroll Cue Animation */}
        <div
          aria-hidden="true"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginTop: 'auto',
            opacity: isVisible ? 0.4 : 0,
            transition: 'opacity 1s ease 0.5s',
          }}
        >
          <div
            style={{
              width: '1px',
              height: '40px',
              backgroundColor: 'var(--color-ink)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: '3px',
                height: '8px',
                borderRadius: '999px',
                backgroundColor: 'var(--color-ink)',
                position: 'absolute',
                left: '-1px',
                top: 0,
                animation: 'scrollcue 1.8s infinite ease-in-out',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
