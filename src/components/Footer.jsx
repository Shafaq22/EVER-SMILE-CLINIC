import React from 'react';
import { MapPin, Phone, Clock, ShieldCheck, Heart, ArrowUp } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export default function Footer({ onOpenAppointment }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#040d18', color: '#cbd5e1', paddingTop: '4.5rem', paddingBottom: '2.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.2fr', gap: '3rem', marginBottom: '3.5rem' }} className="footer-grid">
          
          {/* Col 1 Brand */}
          <div>
            <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', marginBottom: '1.25rem' }}>
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #0088cc 0%, #00d2ff 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C8.5 2 6 4.5 6 7.5c0 2.5 1 5.5 2 8 1 2.5 1.5 4.5 4 4.5s3-2 4-4.5c1-2.5 2-5.5 2-8C18 4.5 15.5 2 12 2z"></path>
                  <path d="M9 10c1.5 1.5 4.5 1.5 6 0"></path>
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em', lineHeight: 1 }}>
                  EVER SMILE
                </div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#00d2ff', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '2px' }}>
                  Dental Clinic • Khammam
                </div>
              </div>
            </a>

            <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Premier dental care facility in Khammam offering Painless Root Canals, Soft Tissue Laser Procedures, Ceramic Crowns, and Cosmetic Dentistry.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#34d399', fontWeight: 600 }}>
              <ShieldCheck size={16} />
              <span>EHS Approved Dental Clinic</span>
            </div>
          </div>

          {/* Col 2 Quick Links */}
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: '1.25rem' }}>
              Quick Navigation
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <li><a href="#about" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.2s' }}>About Us & Doctor</a></li>
              <li><a href="#services" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.2s' }}>Services & Treatments</a></li>
              <li><a href="#doctors" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.2s' }}>Dr. G Naveen Kumar</a></li>
              <li><a href="#gallery" style={{ color: '#00d2ff', textDecoration: 'none', transition: 'color 0.2s', fontWeight: 600 }}>Floating Gallery</a></li>
              <li><a href="#reviews" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.2s' }}>Patient Reviews</a></li>
              <li><a href="#contact" style={{ color: '#cbd5e1', textDecoration: 'none', transition: 'color 0.2s' }}>Location & Map</a></li>
            </ul>
          </div>

          {/* Col 3 Specialities */}
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: '1.25rem' }}>
              Popular Treatments
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: '#94a3b8' }}>
              <li>Single-Visit Root Canal (RCT)</li>
              <li>Soft-Tissue Laser Therapy</li>
              <li>Dental Laminates & Veneers</li>
              <li>Impacted Tooth Extraction</li>
              <li>Zirconia Ceramic Crowns</li>
              <li>Paediatric Dental Care</li>
            </ul>
          </div>

          {/* Col 4 Emergency Contact */}
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: '1.25rem' }}>
              Contact & Helpline
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <MapPin size={16} color="#00d2ff" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>Station Road, Near Musthafa Nagar Circle, Khammam, Telangana 507001</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={16} color="#00d2ff" />
                <a href={`tel:${clinicData.contact.phone}`} style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 700 }}>
                  +91 {clinicData.contact.phone}
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#34d399', fontWeight: 600 }}>
                <Clock size={16} />
                <span>Mon-Sat: 10:00 AM – 8:00 PM (Sun Closed)</span>
              </div>
            </div>

            <button
              className="btn-primary"
              onClick={onOpenAppointment}
              style={{ width: '100%', marginTop: '1.25rem', padding: '0.75rem 1rem', fontSize: '0.9rem' }}
            >
              <span>Book Appointment</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.85rem',
          color: '#64748b'
        }}>
          <div>
            © {new Date().getFullYear()} Ever Smile Dental Clinic. All Rights Reserved. Managing Director: Dr. G Naveen Kumar.
          </div>

          <button
            onClick={scrollToTop}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: 'none',
              color: '#00d2ff',
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.8rem',
              fontWeight: 600
            }}
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
