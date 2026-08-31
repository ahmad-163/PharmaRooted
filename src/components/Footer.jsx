import React from 'react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-ink)',
        color: 'var(--color-bg)',
        position: 'relative',
        paddingTop: '5rem',
        paddingBottom: '3rem',
        overflow: 'hidden',
      }}
    >
      {/* Background Branching Roots SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.06,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <path
          d="M0,320 C300,220 400,100 720,160 C1040,220 1140,80 1440,320 M360,200 C480,120 540,60 600,0 M900,180 C980,100 1020,40 1080,0 M200,260 C260,200 320,180 380,140"
          fill="none"
          stroke="var(--color-bg)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <div
        className="custom-container text-center"
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '800px',
        }}
      >
        {/* Sole Logo Mark — Inverted White Silhouette, No Text */}
        <div className="d-flex justify-content-center mb-4">
          <img
            src="/pharmalogo.png"
            alt="PharmaRooted Logo"
            style={{
              height: '110px',
              width: '110px',
              borderRadius: '50%',
              objectFit: 'cover',
              filter: 'brightness(0) invert(1)',
              opacity: 0.9,
            }}
          />
        </div>

        {/* Brand Statement */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.98rem',
            color: 'rgba(234, 243, 248, 0.75)',
            marginBottom: '2rem',
            maxWidth: '540px',
            margin: '0 auto 2rem auto',
          }}
        >
          Where nature meets science — made with rooted intention in Pakistan.
        </p>

        {/* Navigation Links */}
        <div className="d-flex flex-wrap justify-content-center align-items-center gap-4 mb-4">
          <a
            href="#sagonut"
            className="label-mono"
            style={{
              fontSize: '0.78rem',
              color: 'rgba(255, 255, 255, 0.7)',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)')}
          >
            SagoNut-EF
          </a>
          <span style={{ opacity: 0.3 }}>·</span>
          <a
            href="#neuronova"
            className="label-mono"
            style={{
              fontSize: '0.78rem',
              color: 'rgba(255, 255, 255, 0.7)',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)')}
          >
            NeuroNova
          </a>
          <span style={{ opacity: 0.3 }}>·</span>
          <a
            href="#about"
            className="label-mono"
            style={{
              fontSize: '0.78rem',
              color: 'rgba(255, 255, 255, 0.7)',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)')}
          >
            Our story
          </a>
          <span style={{ opacity: 0.3 }}>·</span>
          <a
            href="#find-us"
            className="label-mono"
            style={{
              fontSize: '0.78rem',
              color: 'rgba(255, 255, 255, 0.7)',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)')}
          >
            Find us
          </a>
        </div>

        {/* Social Icons — Outline Single Stroke SVGs */}
        <div className="d-flex justify-content-center align-items-center gap-3 mb-5">
          <a
            href="https://instagram.com/pharmarooted.pk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              transition: 'background 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-coral)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
          </a>

          <a
            href="https://wa.me/92XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              transition: 'background 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-menthol)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <div
          className="label-mono"
          style={{
            fontSize: '0.72rem',
            color: 'rgba(234, 243, 248, 0.45)',
          }}
        >
          © {currentYear} PharmaRooted. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
