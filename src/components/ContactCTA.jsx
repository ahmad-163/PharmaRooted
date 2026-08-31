import React from 'react'
import { useReveal } from '../hooks/useReveal'
import { useMagnetic } from '../hooks/useMagnetic'

export function ContactCTA() {
  const { ref: sectionRef, isVisible } = useReveal(0.15)
  const magneticButtonRef = useMagnetic(8)

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding"
      style={{
        background: 'linear-gradient(160deg, var(--color-bg), #DCEAF2)',
        position: 'relative',
      }}
    >
      <div className="custom-container" style={{ maxWidth: '560px' }}>
        <div
          className="text-center"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Eyebrow */}
          <div className="label-mono mb-2" style={{ color: 'var(--color-menthol)' }}>
            TALK TO US
          </div>

          {/* Headline */}
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(2.3rem, 4.5vw, 3.5rem)',
              color: 'var(--color-ink)',
              lineHeight: 1.15,
              marginBottom: '1.25rem',
            }}
          >
            A real person replies. Usually within the hour.
          </h2>

          {/* Subhead */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.05rem',
              lineHeight: 1.6,
              color: 'rgba(22, 50, 68, 0.75)',
              marginBottom: '2.25rem',
            }}
          >
            Questions about ingredients, bulk orders, or where to find us next — message us directly.
          </p>

          {/* WhatsApp Primary CTA Pill */}
          <div className="mb-4">
            <a
              ref={magneticButtonRef}
              href="https://wa.me/92XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                backgroundColor: 'var(--color-ink)',
                color: '#ffffff',
                borderRadius: '999px',
                padding: '0.9rem 2.5rem',
                fontSize: '1.05rem',
                fontWeight: 500,
                textDecoration: 'none',
                boxShadow: '0 8px 32px rgba(22, 50, 68, 0.2)',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>Message us on WhatsApp</span>
            </a>
          </div>

          {/* Email Fallback Link */}
          <div>
            <a
              href="mailto:hello@pharmarooted.pk"
              style={{
                fontSize: '0.95rem',
                color: 'rgba(22, 50, 68, 0.65)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-coral)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(22, 50, 68, 0.65)')}
            >
              or email <span style={{ textDecoration: 'underline' }}>hello@pharmarooted.pk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactCTA
