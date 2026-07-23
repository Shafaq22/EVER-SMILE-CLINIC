import React, { useState, useEffect } from 'react';
import { Phone, Clock, MapPin, Calendar, Menu, X, ShieldCheck, Sparkles } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export default function Navbar({ onOpenAppointment }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Detect active section on scroll
      const sections = ['about', 'gallery', 'services', 'doctors', 'reviews', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'doctors', label: 'Doctors' },
    { id: 'gallery', label: 'Gallery', badge: 'Live' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact & Map' }
  ];

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      transition: 'all 0.35s ease'
    }}>
      {/* Top Banner Bar (Collapses smoothly on scroll) */}
      <div style={{
        background: 'linear-gradient(90deg, #071527 0%, #0e2b4f 100%)',
        color: '#ffffff',
        fontSize: '0.85rem',
        padding: scrolled ? '0px' : '0.5rem 0',
        maxHeight: scrolled ? '0px' : '50px',
        opacity: scrolled ? 0 : 1,
        overflow: 'hidden',
        transition: 'all 0.35s ease'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#00d2ff' }}>
              <Clock size={14} />
              <span style={{ fontWeight: 600 }}>Mon-Sat: 10:00 AM – 8:00 PM (Sunday Closed)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#cbd5e1' }}>
              <MapPin size={14} color="#00d2ff" />
              <span>Station Road, Khammam</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#10b981' }}>
              <ShieldCheck size={14} />
              <span>EHS Approved Clinic</span>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a 
              href={`tel:${clinicData.contact.phone}`} 
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#ffffff', textDecoration: 'none', fontWeight: 700, background: 'rgba(0,210,255,0.15)', padding: '0.2rem 0.7rem', borderRadius: '999px', border: '1px solid rgba(0,210,255,0.3)', fontSize: '0.8rem' }}
            >
              <Phone size={13} color="#00d2ff" />
              <span>Call: {clinicData.contact.displayPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Navbar */}
      <nav style={{
        background: scrolled ? 'rgba(7, 21, 39, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(0, 210, 255, 0.25)' : '1px solid rgba(226, 232, 240, 0.9)',
        boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.4)' : '0 4px 20px rgba(15, 23, 42, 0.06)',
        transition: 'all 0.35s ease'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: scrolled ? '68px' : '78px', transition: 'height 0.35s ease' }}>
          
          {/* Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
            <div style={{
              width: scrolled ? '40px' : '44px',
              height: scrolled ? '40px' : '44px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #0088cc 0%, #00d2ff 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(0, 136, 204, 0.35)',
              color: '#ffffff',
              transition: 'all 0.35s ease'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C8.5 2 6 4.5 6 7.5c0 2.5 1 5.5 2 8 1 2.5 1.5 4.5 4 4.5s3-2 4-4.5c1-2.5 2-5.5 2-8C18 4.5 15.5 2 12 2z"></path>
                <path d="M9 10c1.5 1.5 4.5 1.5 6 0"></path>
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: scrolled ? '1.25rem' : '1.35rem', fontWeight: 800, color: scrolled ? '#ffffff' : 'var(--bg-dark)', letterSpacing: '-0.03em', lineHeight: 1, transition: 'color 0.35s ease' }}>
                EVER SMILE
              </div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#00d2ff', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '2px' }}>
                Dental Clinic • Khammam
              </div>
            </div>
          </a>

          {/* Desktop Nav Links (Always pinned in sticky header) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }} className="desktop-nav">
            {navLinks.map(link => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  style={{
                    color: scrolled ? (isActive ? '#00d2ff' : '#cbd5e1') : (isActive ? '#0088cc' : 'var(--text-main)'),
                    textDecoration: 'none',
                    fontWeight: isActive ? 700 : 600,
                    fontSize: '0.925rem',
                    transition: 'all 0.2s ease',
                    position: 'relative',
                    padding: '0.4rem 0.75rem',
                    borderRadius: '999px',
                    background: isActive ? (scrolled ? 'rgba(0, 210, 255, 0.15)' : 'rgba(0, 136, 204, 0.1)') : 'transparent',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span style={{
                      fontSize: '0.65rem',
                      padding: '0.1rem 0.4rem',
                      borderRadius: '999px',
                      background: 'rgba(0, 210, 255, 0.2)',
                      color: '#00d2ff',
                      fontWeight: 800,
                      textTransform: 'uppercase'
                    }}>
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="btn-primary" onClick={onOpenAppointment} style={{ padding: scrolled ? '0.65rem 1.35rem' : '0.8rem 1.6rem', fontSize: '0.9rem' }}>
              <Calendar size={16} />
              <span>Book Appointment</span>
            </button>

            {/* Mobile Toggle Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-toggle"
              style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', color: scrolled ? '#ffffff' : 'var(--text-main)' }}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div style={{ background: '#071527', borderTop: '1px solid rgba(0, 210, 255, 0.2)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {navLinks.map(link => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid rgba(255,255,255,0.06)'
                }}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', borderRadius: '999px', background: '#00d2ff', color: '#071527', fontWeight: 800 }}>
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
            <button className="btn-primary" onClick={() => { setMobileMenuOpen(false); onOpenAppointment(); }} style={{ width: '100%', marginTop: '0.5rem' }}>
              <Calendar size={18} />
              <span>Book Appointment Now</span>
            </button>
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 992px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}
