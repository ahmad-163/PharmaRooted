import React from 'react'
import { useReveal } from '../hooks/useReveal'

const stallDates = [
  { date: 'SEP 04', venue: 'LUMS, Lahore', detail: 'Spring Bazaar' },
  { date: 'SEP 18', venue: 'IBA Karachi', detail: 'Wellness Expo' },
  { date: 'OCT 02', venue: 'NUST, Islamabad', detail: 'Health Fair' },
]

export function TourDates() {
  const { ref: sectionRef, isVisible } = useReveal(0.15)

  return (
    <div style={{ position: 'relative', backgroundColor: 'var(--color-ink)' }}>
      {/* Top Gradient Blend Transition */}
      <div
        style={{
          height: '140px',
          background: 'linear-gradient(to bottom, var(--color-bg), var(--color-ink))',
        }}
      />

      <section
        id="find-us"
        ref={sectionRef}
        style={{
          backgroundColor: 'var(--color-ink)',
          color: 'var(--color-bg)',
          paddingTop: '2rem',
          paddingBottom: '2rem',
          position: 'relative',
        }}
      >
        <div className="custom-container" style={{ maxWidth: '840px' }}>
          {/* Header */}
          <div
            className="text-center mb-5"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="label-mono mb-2" style={{ color: 'var(--color-menthol)' }}>
              CATCH US LIVE
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
                color: 'var(--color-bg)',
              }}
            >
              We sell face to face. Come find us.
            </h2>
          </div>

          {/* Tour Dates List */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.15s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.15s',
            }}
          >
            {stallDates.map((item, idx) => (
              <div
                key={idx}
                className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between py-4"
                style={{
                  borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
                  gap: '1rem',
                }}
              >
                {/* Date */}
                <div
                  className="label-mono"
                  style={{
                    fontSize: '1.1rem',
                    color: 'var(--color-coral)',
                    minWidth: '120px',
                  }}
                >
                  {item.date}
                </div>

                {/* Venue & Details */}
                <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2 gap-sm-4 flex-grow-1">
                  <span
                    style={{
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      color: 'var(--color-bg)',
                    }}
                  >
                    {item.venue}
                  </span>
                  <span
                    style={{
                      fontSize: '0.95rem',
                      color: 'rgba(234, 243, 248, 0.65)',
                      fontStyle: 'italic',
                    }}
                  >
                    — {item.detail}
                  </span>
                </div>

                {/* Status chip */}
                <div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      color: 'rgba(255, 255, 255, 0.8)',
                    }}
                  >
                    CONFIRMED
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Instagram Follow Link */}
          <div
            className="text-center mt-5"
            style={{
              opacity: isVisible ? 1 : 0,
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
            }}
          >
            <p style={{ fontSize: '1.05rem', color: 'rgba(234, 243, 248, 0.85)' }}>
              New stops added often —{' '}
              <a
                href="https://instagram.com/pharmarooted.pk"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--color-coral)',
                  textDecoration: 'underline',
                  fontWeight: 500,
                  textUnderlineOffset: '4px',
                }}
              >
                follow along on Instagram for the next one
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Gradient Blend Transition */}
      <div
        style={{
          height: '140px',
          background: 'linear-gradient(to bottom, var(--color-ink), var(--color-card))',
        }}
      />
    </div>
  )
}

export default TourDates
