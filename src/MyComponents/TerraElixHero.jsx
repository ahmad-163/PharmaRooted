import React, { useState, useEffect } from 'react'

/**
 * Requires Bootstrap's CSS to be loaded globally in your project
 * (e.g. `import 'bootstrap/dist/css/bootstrap.min.css'` in main.jsx,
 * or a CDN link in index.html) — same setup as your PharmaRooted Navbar.
 *
 * Swap the image URLs below with your real assets; everything else
 * (layout, spacing, type sizes, button shape) mirrors the reference design.
 */

const bgUrl = '/hero.png'
const bottleUrl =
  'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=800&auto=format&fit=crop' // dummy supplement bottle
const capsulesUrl =
  'https://images.unsplash.com/photo-1550572017-edd951b55104?q=80&w=600&auto=format&fit=crop' // dummy capsules close-up
const avatar1 = 'https://randomuser.me/api/portraits/men/32.jpg'
const avatar2 = 'https://randomuser.me/api/portraits/women/44.jpg'
const avatar3 = 'https://randomuser.me/api/portraits/women/68.jpg'
const profileAvatar = 'https://randomuser.me/api/portraits/men/12.jpg'

const navLinks = ['About', 'Products', 'Promotions', 'Contact']

/* ---- tiny inline icons so there's zero extra dependency ---- */
const SearchIcon = (props) => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
)
const BagIcon = (props) => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <path d="M6 8h12l-1 12H7L6 8z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
)
const BookmarkIcon = (props) => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <path d="M6 3h12v18l-6-4-6 4V3z" />
  </svg>
)
const ArrowIcon = (props) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" {...props}>
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
)
const CheckIcon = (props) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" {...props}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      className="d-flex justify-content-between align-items-center position-absolute top-0 start-0 end-0"
      style={{ zIndex: 20, padding: '1.5rem 2.5rem', color: '#fff' }}
    >
      <span style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.01em' }}>TerraElix</span>

      <div className="d-none d-lg-flex align-items-center gap-4" style={{ fontSize: '0.95rem', fontWeight: 500 }}>
        {navLinks.map((label) => (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            style={{ color: '#fff', textDecoration: 'none', opacity: 0.95 }}
          >
            {label}
          </a>
        ))}
      </div>

      <div className="d-none d-lg-flex align-items-center gap-3">
        <SearchIcon style={{ cursor: 'pointer' }} />
        <BagIcon style={{ cursor: 'pointer' }} />
        <BookmarkIcon style={{ cursor: 'pointer' }} />
        <img
          src={profileAvatar}
          alt="Profile"
          style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.7)' }}
        />
      </div>

      <button
        className="d-lg-none"
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
        style={{ background: 'none', border: 'none', display: 'flex', flexDirection: 'column', gap: 5, padding: 0 }}
      >
        <span style={{ width: 26, height: 2, background: '#fff' }}></span>
        <span style={{ width: 26, height: 2, background: '#fff' }}></span>
        <span style={{ width: 18, height: 2, background: '#fff' }}></span>
      </button>

      {/* mobile menu overlay */}
      <div
        className="d-lg-none"
        style={{
          position: 'fixed',
          inset: 0,
          background: '#0b1f14',
          zIndex: 1050,
          transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)',
          padding: '1.5rem 2rem',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-5">
          <span style={{ fontSize: '1.5rem', fontWeight: 600, color: '#fff' }}>TerraElix</span>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            style={{ background: 'none', border: 'none', fontSize: '1.8rem', color: '#fff', lineHeight: 1 }}
          >
            &times;
          </button>
        </div>
        <div className="d-flex flex-column gap-4">
          {navLinks.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{ fontSize: '1.8rem', color: '#fff', textDecoration: 'none' }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

const Hero = () => {
  return (
    <section
      className="position-relative d-flex align-items-center"
      style={{
        backgroundImage: `url(${bgUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        overflow: 'hidden',
      }}
    >
      {/* Hero content area */}
      <div
        className="container-fluid position-relative"
        style={{
          zIndex: 10,
          paddingTop: '8.5rem',
          paddingBottom: '4rem',
          paddingLeft: 'clamp(1.5rem, 5vw, 4rem)',
          paddingRight: 'clamp(1.5rem, 5vw, 4rem)',
          width: '100%',
        }}
      >
        <div className="row align-items-center">
          {/* Left: Headline & Caption using brand fonts & colors */}
          <div className="col-12 col-lg-6">
            <br/><br/><br/><br/><br/>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                color: 'var(--color-ink)',
                fontWeight: 600,
                lineHeight: 1.1,
                fontSize: 'clamp(2.4rem, 4.5vw, 4rem)',
                marginBottom: '1.25rem',
              }}
            >
              The Power <span style={{ color: 'var(--color-menthol)' }}>of Nature</span>
              <br />
              in Every Capsule
            </h1>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                color: 'rgba(22, 50, 68, 0.82)',
                fontSize: 'clamp(0.95rem, 1.3vw, 1.1rem)',
                lineHeight: 1.6,
                maxWidth: '480px',
                marginBottom: '2rem',
                fontWeight: 400,
              }}
            >
              Discover our plant-based, science-backed formulas crafted to restore balance, enhance clarity, and support your daily vitality.
            </p>

            <div className="d-flex align-items-center gap-3 flex-wrap">
              <a
                href="#explore"
                className="d-inline-flex align-items-center gap-2"
                style={{
                  background: 'var(--color-ink)',
                  color: '#ffffff',
                  borderRadius: '9999px',
                  padding: '0.85rem 1.8rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  boxShadow: '0 6px 20px rgba(22, 50, 68, 0.2)',
                  transition: 'transform 0.2s ease, boxShadow 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(22, 50, 68, 0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(22, 50, 68, 0.2)'
                }}
              >
                <span>Explore Products</span>
                <ArrowIcon />
              </a>

              <a
                href="#sagonut"
                className="d-inline-flex align-items-center gap-2"
                style={{
                  background: 'rgba(234, 243, 248, 0.85)',
                  color: 'var(--color-ink)',
                  border: '1px solid rgba(22, 50, 68, 0.15)',
                  borderRadius: '9999px',
                  padding: '0.85rem 1.6rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <span>Learn More</span>
              </a>
            </div>
          </div>

          {/* Right: Empty so the hero.png image products are 100% visible */}
          <div className="col-12 col-lg-6"></div>
        </div>
      </div>
    </section>
  )
}

const TerraElixHero = () => {
  return (
    <div>
      <Hero />
    </div>
  )
}

export default TerraElixHero
export { Navbar, Hero }