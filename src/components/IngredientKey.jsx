import React, { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const ingredientsData = [
  {
    name: 'Fox Nut (Makhana)',
    benefit: "Rich in protein and fibre — the base of SagoNut-EF's fizz.",
    accent: 'var(--color-coral)',
    tintBg: 'rgba(232, 103, 79, 0.12)',
    svgPath: (
      <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8zm-2-10a1.5 1.5 0 111.5-1.5A1.5 1.5 0 0110 10zm4 4a1.5 1.5 0 111.5-1.5A1.5 1.5 0 0114 14z" fill="none" stroke="currentColor" strokeWidth="1.5" />
    )
  },
  {
    name: 'Sago Pearl',
    benefit: "Slow-release energy that's gentle on digestion.",
    accent: 'var(--color-menthol)',
    tintBg: 'rgba(62, 126, 166, 0.12)',
    svgPath: (
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="9" cy="9" r="4" />
        <circle cx="16" cy="14" r="3.5" />
        <circle cx="9" cy="16" r="3" />
      </g>
    )
  },
  {
    name: 'Strawberry',
    benefit: "Real fruit flavor, packed with antioxidants.",
    accent: 'var(--color-coral)',
    tintBg: 'rgba(232, 103, 79, 0.12)',
    svgPath: (
      <path d="M12 21c-4-3-7-7-7-11a5 5 0 019-3 5 5 0 019 3c0 4-3 8-7 11zm-3-15l3-3m0 0l3 3m-3-3v3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    )
  },
  {
    name: 'Orange',
    benefit: "A zesty vitamin C boost.",
    accent: 'var(--color-coral)',
    tintBg: 'rgba(232, 103, 79, 0.12)',
    svgPath: (
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 12L7.5 7.5M12 12v-6M12 12l4.5-4.5M12 12h6M12 12l4.5 4.5" />
      </g>
    )
  },
  {
    name: 'Lavender',
    benefit: "Calming, traditionally used to ease anxiety.",
    accent: 'var(--color-violet)',
    tintBg: 'rgba(139, 133, 196, 0.15)',
    svgPath: (
      <path d="M12 22V8m0 0a3 3 0 10-3-3m3 3a3 3 0 113-3m-3 8a3 3 0 10-3-3m3 3a3 3 0 113-3m-3 8a3 3 0 10-3-3m3 3a3 3 0 113-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    )
  },
  {
    name: 'Peppermint',
    benefit: "Sharpens focus, clears the head.",
    accent: 'var(--color-menthol)',
    tintBg: 'rgba(62, 126, 166, 0.12)',
    svgPath: (
      <path d="M12 3c6 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9zm0 0v18M6 8c4 2 8 2 12 0M6 16c4-2 8-2 12 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    )
  },
  {
    name: 'Menthol',
    benefit: "Cooling relief, fast-acting.",
    accent: 'var(--color-menthol)',
    tintBg: 'rgba(62, 126, 166, 0.12)',
    svgPath: (
      <path d="M12 2.5nC12 2.5 5 10 5 14.5a7 7 0 0014 0C19 10 12 2.5 12 2.5zM12 18a3.5 3.5 0 01-3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    )
  },
  {
    name: 'Camphor',
    benefit: "Sensory relief for tension and stress.",
    accent: 'var(--color-violet)',
    tintBg: 'rgba(139, 133, 196, 0.15)',
    svgPath: (
      <path d="M12 3l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    )
  },
]

export function IngredientKey() {
  const { ref: sectionRef, isVisible } = useReveal(0.15)
  const [flippedIndex, setFlippedIndex] = useState(null)

  const handleCardClick = (idx) => {
    setFlippedIndex(flippedIndex === idx ? null : idx)
  }

  return (
    <section
      id="ingredients"
      ref={sectionRef}
      className="section-padding"
      style={{
        backgroundColor: 'var(--color-card)',
        position: 'relative',
      }}
    >
      <div className="custom-container">
        {/* Header */}
        <div
          className="text-center mb-5"
          style={{
            maxWidth: '640px',
            margin: '0 auto',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="label-mono mb-2" style={{ color: 'var(--color-menthol)' }}>
            THE INGREDIENT KEY
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              color: 'var(--color-ink)',
            }}
          >
            Every ingredient, on the record.
          </h2>
        </div>

        {/* 8-Item Specimen Board Grid */}
        <div className="row g-4">
          {ingredientsData.map((item, idx) => {
            const isFlipped = flippedIndex === idx
            const delay = `${idx * 90}ms`

            return (
              <div
                key={idx}
                className="col-12 col-sm-6 col-lg-3"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                  transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                  transitionDelay: delay,
                }}
              >
                <div
                  className={`flip-card ${isFlipped ? 'flipped' : ''}`}
                  onClick={() => handleCardClick(idx)}
                  style={{
                    height: '240px',
                    width: '100%',
                  }}
                >
                  <div className="flip-card-inner">
                    {/* Front Face */}
                    <div
                      className="flip-card-front d-flex flex-column align-items-center justify-content-center p-4"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid rgba(22, 50, 68, 0.08)',
                        boxShadow: '0 4px 20px rgba(22, 50, 68, 0.04)',
                      }}
                    >
                      <div
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '50%',
                          backgroundColor: item.tintBg,
                          color: item.accent,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '1.25rem',
                        }}
                      >
                        <svg width="28" height="28" viewBox="0 0 24 24">
                          {item.svgPath}
                        </svg>
                      </div>

                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontStyle: 'italic',
                          fontSize: '1.35rem',
                          color: 'var(--color-ink)',
                          margin: 0,
                        }}
                      >
                        {item.name}
                      </h3>

                      <span
                        className="label-mono mt-3"
                        style={{
                          fontSize: '0.68rem',
                          color: item.accent,
                          opacity: 0.8,
                        }}
                      >
                        HOVER / TAP TO REVEAL ⁘
                      </span>
                    </div>

                    {/* Back Face */}
                    <div
                      className="flip-card-back d-flex flex-column align-items-center justify-content-center p-4"
                      style={{
                        backgroundColor: item.tintBg,
                        border: `1px solid ${item.accent}`,
                        color: 'var(--color-ink)',
                      }}
                    >
                      <span
                        className="label-mono mb-2"
                        style={{ fontSize: '0.72rem', color: item.accent }}
                      >
                        SPECIMEN DATA
                      </span>
                      <p
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.95rem',
                          lineHeight: 1.5,
                          margin: 0,
                        }}
                      >
                        {item.benefit}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default IngredientKey
