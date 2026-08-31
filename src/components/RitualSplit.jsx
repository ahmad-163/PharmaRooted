import React, { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { useMagnetic } from '../hooks/useMagnetic'

const sagonutBenefits = [
  {
    label: 'Immunity Boost',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  {
    label: 'Energy & Vitality',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
  },
  {
    label: 'Gut Health',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 20h10M12 20V10M12 10C12 6 8 4 4 5c0 4 3 7 8 5M12 10c0-4 4-6 8-5 0 4-3 7-8 5"/>
      </svg>
    ),
  },
  {
    label: 'Antioxidant Support',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.364-6.364l-2.121 2.121M7.757 16.243l-2.121 2.121m12.728 0l-2.121-2.121M7.757 7.757L5.636 5.636"/>
      </svg>
    ),
  },
]

export function RitualSplit() {
  const [hoveredHalf, setHoveredHalf] = useState(null)
  const { ref: sagonutRef, isVisible: isSagonutVisible } = useReveal(0.15)
  const { ref: neuronovaRef, isVisible: isNeuronovaVisible } = useReveal(0.15)

  const sagonutMagneticRef = useMagnetic(8)
  const neuronovaMagneticRef = useMagnetic(8)

  return (
    <section
      style={{
        width: '100%',
        minHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      <div
        className="d-flex flex-column flex-lg-row w-100"
        style={{ minHeight: '85vh' }}
      >
        {/* Left Half — SagoNut-EF */}
        <div
          id="sagonut"
          ref={sagonutRef}
          onMouseEnter={() => setHoveredHalf('sagonut')}
          onMouseLeave={() => setHoveredHalf(null)}
          style={{
            flex: hoveredHalf === 'sagonut' ? '0 0 58%' : hoveredHalf === 'neuronova' ? '0 0 42%' : '0 0 50%',
            background: 'linear-gradient(135deg, #FBEAE4, var(--color-bg))',
            padding: '5rem 3rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'flex 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              maxWidth: '480px',
              width: '100%',
              opacity: isSagonutVisible ? 1 : 0,
              transform: isSagonutVisible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Eyebrow */}
            <div className="label-mono mb-2" style={{ color: 'var(--color-coral)' }}>
              ENERGY · IMMUNITY · GUT HEALTH
            </div>

            {/* Title */}
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: '2.8rem',
                color: 'var(--color-ink)',
                marginBottom: '0.5rem',
              }}
            >
              SagoNut-EF
            </h2>

            {/* Tagline */}
            <p
              style={{
                fontSize: '1.1rem',
                color: 'rgba(22, 50, 68, 0.8)',
                marginBottom: '1.75rem',
              }}
            >
              Effervescent nutrition, real fruit, real fast.
            </p>

            {/* Product Image */}
            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                marginBottom: '1.75rem',
                boxShadow: '0 8px 32px rgba(232, 103, 79, 0.15)',
                transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: hoveredHalf === 'sagonut' ? 'scale(1.02)' : 'scale(1)',
                maxHeight: '280px',
              }}
            >
              <img
                src="/sagonut-product.png"
                alt="SagoNut-EF Product"
                style={{
                  width: '100%',
                  height: '280px',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            {/* Benefit List (Custom SVG icons, no emoji) */}
            <div className="row g-2 mb-3">
              {sagonutBenefits.map((item, idx) => (
                <div key={idx} className="col-6">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '0.88rem',
                      fontWeight: 500,
                      color: 'var(--color-ink)',
                      background: 'rgba(255, 255, 255, 0.65)',
                      padding: '6px 12px',
                      borderRadius: '8px',
                    }}
                  >
                    <span style={{ color: 'var(--color-coral)', display: 'inline-flex' }}>{item.svg}</span>
                    <span>{item.label}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Flavor Chips */}
            <div className="d-flex align-items-center gap-2 mb-4">
              <span className="label-mono" style={{ fontSize: '0.72rem', color: 'rgba(22, 50, 68, 0.6)' }}>
                FLAVORS:
              </span>
              <span
                style={{
                  border: '1px solid var(--color-coral)',
                  borderRadius: '999px',
                  padding: '3px 12px',
                  fontSize: '0.8rem',
                  color: 'var(--color-coral)',
                  fontWeight: 500,
                }}
              >
                Strawberry Delight
              </span>
              <span
                style={{
                  border: '1px solid var(--color-coral)',
                  borderRadius: '999px',
                  padding: '3px 12px',
                  fontSize: '0.8rem',
                  color: 'var(--color-coral)',
                  fontWeight: 500,
                }}
              >
                Orange Zest
              </span>
            </div>

            {/* WhatsApp CTA */}
            <a
              ref={sagonutMagneticRef}
              href="https://wa.me/92XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'var(--color-coral)',
                color: '#ffffff',
                borderRadius: '999px',
                padding: '0.75rem 1.75rem',
                fontSize: '0.95rem',
                fontWeight: 500,
                textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(232, 103, 79, 0.25)',
              }}
            >
              <span>Order SagoNut on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Half — NeuroNova */}
        <div
          id="neuronova"
          ref={neuronovaRef}
          onMouseEnter={() => setHoveredHalf('neuronova')}
          onMouseLeave={() => setHoveredHalf(null)}
          style={{
            flex: hoveredHalf === 'neuronova' ? '0 0 58%' : hoveredHalf === 'sagonut' ? '0 0 42%' : '0 0 50%',
            background: 'linear-gradient(135deg, #E4F0F5, var(--color-bg))',
            padding: '5rem 3rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'flex 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              maxWidth: '480px',
              width: '100%',
              opacity: isNeuronovaVisible ? 1 : 0,
              transform: isNeuronovaVisible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Eyebrow */}
            <div className="label-mono mb-2" style={{ color: 'var(--color-menthol)' }}>
              FOCUS · CALM · STRESS RELIEF
            </div>

            {/* Title */}
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: '2.8rem',
                color: 'var(--color-ink)',
                marginBottom: '0.5rem',
              }}
            >
              NeuroNova
            </h2>

            {/* Tagline */}
            <p
              style={{
                fontSize: '1.1rem',
                color: 'rgba(22, 50, 68, 0.8)',
                marginBottom: '1.75rem',
              }}
            >
              A stress reliever you carry in your pocket.
            </p>

            {/* Product Image */}
            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                marginBottom: '1.75rem',
                boxShadow: '0 8px 32px rgba(62, 126, 166, 0.15)',
                transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: hoveredHalf === 'neuronova' ? 'scale(1.02)' : 'scale(1)',
                maxHeight: '280px',
              }}
            >
              <img
                src="/neuronova-product.png"
                alt="NeuroNova Nasal Stick Product"
                style={{
                  width: '100%',
                  height: '280px',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            {/* Benefit List / Scent Chips */}
            <div className="mb-3">
              <span className="label-mono mb-2 d-block" style={{ fontSize: '0.72rem', color: 'rgba(22, 50, 68, 0.6)' }}>
                ESSENTIAL AROMATHERAPY SCENTS:
              </span>
              <div className="d-flex flex-wrap gap-2">
                {['Lavender', 'Peppermint', 'Menthol', 'Camphor'].map((scent, idx) => (
                  <span
                    key={idx}
                    style={{
                      border: '1px solid var(--color-menthol)',
                      borderRadius: '999px',
                      padding: '4px 14px',
                      fontSize: '0.85rem',
                      color: 'var(--color-menthol)',
                      fontWeight: 500,
                      background: 'rgba(255, 255, 255, 0.6)',
                    }}
                  >
                    {scent}
                  </span>
                ))}
              </div>
            </div>

            {/* Benefits summary */}
            <p
              className="mb-4"
              style={{
                fontSize: '0.9rem',
                color: 'rgba(22, 50, 68, 0.75)',
                lineHeight: 1.5,
              }}
            >
              Targeted nasal inhaler formulated to help soothe exam nerves, clear sensory overload, and ground your focus instantly.
            </p>

            {/* WhatsApp CTA */}
            <a
              ref={neuronovaMagneticRef}
              href="https://wa.me/92XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'var(--color-menthol)',
                color: '#ffffff',
                borderRadius: '999px',
                padding: '0.75rem 1.75rem',
                fontSize: '0.95rem',
                fontWeight: 500,
                textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(62, 126, 166, 0.25)',
              }}
            >
              <span>Order NeuroNova on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RitualSplit
