import React, { useState, useEffect } from 'react'

const navItems = [
  { id: 'sagonut', label: 'SagoNut-EF', color: '#E8674F', icon: '⁘' },
  { id: 'neuronova', label: 'NeuroNova', color: '#3E7EA6', icon: '⁘' },
  { id: 'about', label: 'Our story', color: '#8B85C4' },
  { id: 'find-us', label: 'Find us', color: '#163244' },
]

function Navbar() {
  const [activeId, setActiveId] = useState('sagonut')
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Scroll position listener to toggle sticky state of ONLY the pill
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    handleScroll() // initial check
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scrollspy observer
  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-30% 0px -60% 0px' }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1000, width: '100%', background: 'transparent' }}>
      {/* Top Utility Bar: "Where nature meets science..." (Scrolls away) */}
      <div
        className="d-none d-md-flex justify-content-between align-items-center"
        style={{
          background: 'transparent',
          padding: '0.6rem 2.5rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--color-menthol)',
        }}
      >
        <span>Where nature meets science</span>
        <div className="d-flex gap-3">
          <a
            href="#sagonut"
            style={{
              color: 'var(--color-menthol)',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-coral)' }}></span>
            SagoNut-EF
          </a>
          <a
            href="#neuronova"
            style={{
              color: 'var(--color-menthol)',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-menthol)' }}></span>
            NeuroNova
          </a>
        </div>
      </div>

      {/* Main Header Container (Scrolls away naturally) */}
      <header
        style={{
          background: 'transparent',
          padding: '0.5rem 2rem',
        }}
      >
        <div className="d-flex justify-content-between align-items-center" style={{ maxWidth: '1240px', margin: '0 auto' }}>
          {/* Left: Rounded Logo (Scrolls away) */}
          <a href="#home" className="d-flex align-items-center" style={{ textDecoration: 'none' }}>
            <img
              src="/pharmalogo.png"
              alt="PharmaRooted"
              style={{
                height: '75px',
                width: '75px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid rgba(255, 255, 255, 0.4)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
              }}
            />
          </a>

          {/* Placeholder spacer when pill is fixed */}
          {isScrolled && <div className="d-none d-lg-block" style={{ width: '380px' }} />}

          {/* Right: Order on WhatsApp Button (Scrolls away) */}
          <div className="d-none d-lg-block">
            <a
              href="https://wa.me/92XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'var(--color-ink)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '9999px',
                padding: '0.55rem 1.35rem',
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: '0.88rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 16px rgba(22, 50, 68, 0.12)',
                transition: 'transform 0.2s ease, boxShadow 0.2s ease, background 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)'
                e.currentTarget.style.background = 'var(--color-menthol)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.background = 'var(--color-ink)'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="d-lg-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{
              background: 'rgba(255, 255, 255, 0.6)',
              border: '1px solid rgba(22, 50, 68, 0.1)',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-ink)',
              fontSize: '1.1rem',
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* The Navigation Links Pill (ONLY component that becomes STICKY/FIXED on scroll) */}
      <div
        className="d-none d-lg-flex align-items-center"
        style={{
          position: isScrolled ? 'fixed' : 'absolute',
          top: isScrolled ? '20px' : '48px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1050,
          background: 'rgba(255, 255, 255, 0.45)',
          backdropFilter: 'blur(16px) saturate(180%)',
          WebkitBackdropFilter: 'blur(16px) saturate(180%)',
          border: '1px solid rgba(255, 255, 255, 0.6)',
          borderRadius: '9999px',
          padding: '5px 8px',
          boxShadow: isScrolled ? '0 12px 36px rgba(22, 50, 68, 0.18)' : '0 8px 32px rgba(0, 0, 0, 0.08)',
          gap: '4px',
          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {navItems.map((item) => {
          const isActive = activeId === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveId(item.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '6px 16px',
                borderRadius: '9999px',
                fontSize: '0.88rem',
                fontWeight: 500,
                fontFamily: 'var(--font-body)',
                textDecoration: 'none',
                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                background: isActive ? 'var(--color-menthol)' : 'transparent',
                color: isActive ? '#ffffff' : 'var(--color-ink)',
                boxShadow: isActive ? 'inset 0 1px 1px rgba(255,255,255,0.4), 0 2px 8px rgba(0,0,0,0.1)' : 'none',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = 'var(--color-menthol)'
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.6)'
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = 'var(--color-ink)'
                  e.currentTarget.style.background = 'transparent'
                }
              }}
            >
              {isActive && (
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#ffffff',
                    boxShadow: '0 0 6px #ffffff',
                    display: 'inline-block',
                  }}
                />
              )}
              <span>{item.label}</span>
              {item.icon && (
                <span style={{ fontSize: '0.75rem', marginLeft: '2px', opacity: 0.8 }}>
                  {item.icon}
                </span>
              )}
            </a>
          );
        })}
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className="d-lg-none"
          style={{
            position: 'fixed',
            inset: 0,
            top: '60px',
            background: 'rgba(255, 255, 255, 0.45)',
            backdropFilter: 'blur(20px)',
            zIndex: 999,
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
          }}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => {
                setActiveId(item.id)
                setMenuOpen(false)
              }}
              style={{
                color: activeId === item.id ? 'var(--color-coral)' : '#3E7EA6',
                fontSize: '1.25rem',
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                textDecoration: 'none',
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://wa.me/92XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#163244',
              color: '#ffffff',
              borderRadius: '9999px',
              padding: '0.8rem',
              textAlign: 'center',
              fontWeight: 600,
              textDecoration: 'none',
              marginTop: 'auto',
            }}
          >
            Order on WhatsApp
          </a>
        </div>
      )}
    </div>
  )
}

export default Navbar
