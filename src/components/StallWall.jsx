import React from 'react'
import { useReveal } from '../hooks/useReveal'

const stallQuotes = [
  {
    quote: "Didn't expect a nasal stick to actually calm me down before an exam, but here we are.",
    author: "Ayesha",
    context: "LUMS student",
    rotation: '-3deg',
    tapeColor: 'var(--color-coral)',
  },
  {
    quote: "The orange one tastes like an actual orange, not a vitamin tablet pretending to.",
    author: "Bilal",
    context: "exhibition visitor",
    rotation: '2deg',
    tapeColor: 'var(--color-menthol)',
  },
  {
    quote: "Bought one for myself and ended up buying three more for my hostel roommates.",
    author: "Sana",
    context: "IBA Karachi",
    rotation: '-1deg',
    tapeColor: 'var(--color-violet)',
  },
  {
    quote: "The fizz feels so fresh and light — perfect boost between long afternoon lectures.",
    author: "Zainab",
    context: "NUST student",
    rotation: '3deg',
    tapeColor: 'var(--color-coral)',
  },
]

export function StallWall() {
  const { ref: sectionRef, isVisible } = useReveal(0.15)

  return (
    <section
      id="reviews"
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
          <div className="label-mono mb-2" style={{ color: 'var(--color-violet)' }}>
            STRAIGHT FROM THE STALL
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              color: 'var(--color-ink)',
            }}
          >
            What people say when they try it in person.
          </h2>
        </div>

        {/* Corkboard Grid of Quotes */}
        <div className="row g-4 justify-content-center">
          {stallQuotes.map((item, idx) => (
            <div
              key={idx}
              className="col-12 col-md-6 col-lg-3"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                transitionDelay: `${idx * 90}ms`,
              }}
            >
              <div
                style={{
                  position: 'relative',
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  padding: '2.25rem 1.5rem 1.5rem 1.5rem',
                  boxShadow: '0 8px 24px rgba(22, 50, 68, 0.06)',
                  border: '1px solid rgba(22, 50, 68, 0.08)',
                  transform: `rotate(${item.rotation})`,
                  transition: 'transform 0.3s ease, boxShadow 0.3s ease',
                  minHeight: '220px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                {/* Decorative Washi Tape Strip */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(-1deg)',
                    width: '70px',
                    height: '22px',
                    backgroundColor: item.tapeColor,
                    opacity: 0.7,
                    borderRadius: '2px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  }}
                />

                {/* Quote Body */}
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.98rem',
                    lineHeight: 1.55,
                    color: 'var(--color-ink)',
                    margin: '0 0 1.25rem 0',
                  }}
                >
                  "{item.quote}"
                </p>

                {/* Author context */}
                <div
                  className="label-mono"
                  style={{
                    fontSize: '0.72rem',
                    color: 'rgba(22, 50, 68, 0.65)',
                    borderTop: '1px dashed rgba(22, 50, 68, 0.12)',
                    paddingTop: '0.75rem',
                  }}
                >
                  — {item.author}, <span style={{ textTransform: 'none', fontStyle: 'italic' }}>{item.context}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StallWall
