import React, { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'

const journalEntries = [
  {
    entry: 'ENTRY 01',
    title: 'The idea',
    copy: 'It started in a university lab, testing whether fox nut and sago could carry more than just texture — turns out they carry real nutrition too.',
    rotation: '-1deg',
    photo: '/founder-lab.png',
  },
  {
    entry: 'ENTRY 02',
    title: 'The mentor',
    copy: 'A faculty advisor who believed the idea was worth funding out of pocket before it was worth funding at all.',
    rotation: '1deg',
    photo: '/founder-lab.png',
  },
  {
    entry: 'ENTRY 03',
    title: 'The first stall',
    copy: 'No warehouse, no funding round — just a folding table, a wooden tray, and a strip of fairy lights.',
    rotation: '-1.5deg',
    photo: '/founder-lab.png',
  },
]

export function LabNotebook() {
  const { ref: sectionRef, isVisible } = useReveal(0.15)
  const scrollContainerRef = useRef(null)

  const handleScroll = (direction) => {
    if (!scrollContainerRef.current) return
    const container = scrollContainerRef.current
    const scrollAmount = container.clientWidth * 0.7
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding"
      style={{
        backgroundColor: 'var(--color-bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="custom-container mb-4">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3">
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="label-mono mb-2" style={{ color: 'var(--color-violet)' }}>
              LAB NOTEBOOK · OUR STORY
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                color: 'var(--color-ink)',
                margin: 0,
              }}
            >
              Where nature meets science.
            </h2>
          </div>

          {/* Navigation Scroll Buttons */}
          <div
            className="d-flex gap-2"
            style={{
              opacity: isVisible ? 1 : 0,
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
            }}
          >
            <button
              onClick={() => handleScroll('left')}
              aria-label="Scroll left"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-ink)',
                color: '#ffffff',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(22, 50, 68, 0.15)',
              }}
            >
              ←
            </button>
            <button
              onClick={() => handleScroll('right')}
              aria-label="Scroll right"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-ink)',
                color: '#ffffff',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(22, 50, 68, 0.15)',
              }}
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Snap Strip */}
      <div className="custom-container">
        <div
          ref={scrollContainerRef}
          className="hide-scrollbar d-flex gap-4 py-3"
          style={{
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            paddingBottom: '1rem',
          }}
        >
          {journalEntries.map((item, idx) => (
            <div
              key={idx}
              style={{
                flex: '0 0 auto',
                width: 'clamp(320px, 85vw, 420px)',
                scrollSnapAlign: 'start',
                backgroundColor: 'var(--color-card)',
                borderRadius: '20px',
                padding: '2.25rem',
                transform: `rotate(${item.rotation})`,
                boxShadow: '0 8px 32px rgba(22, 50, 68, 0.08)',
                border: '1px solid rgba(22, 50, 68, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.3s ease, boxShadow 0.3s ease',
              }}
            >
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span
                    className="label-mono"
                    style={{ fontSize: '0.75rem', color: 'var(--color-violet)' }}
                  >
                    {item.entry}
                  </span>
                  <span style={{ color: 'var(--color-violet)', opacity: 0.6, display: 'inline-flex' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 17v5M9 2h6l-1 7h3l-5 8 1-8H9L8 2z"/>
                    </svg>
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '1.8rem',
                    color: 'var(--color-ink)',
                    marginBottom: '1rem',
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    lineHeight: 1.6,
                    color: 'rgba(22, 50, 68, 0.85)',
                  }}
                >
                  "{item.copy}"
                </p>
              </div>

              <div className="d-flex align-items-center gap-3 mt-4 pt-3 border-top border-light-subtle">
                <img
                  src={item.photo}
                  alt={item.title}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid var(--color-violet)',
                  }}
                />
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-ink)' }}>
                    PharmaRooted Lab
                  </div>
                  <div className="label-mono" style={{ fontSize: '0.65rem', opacity: 0.6 }}>
                    FIELD RESEARCH NOTEBOOK
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LabNotebook
