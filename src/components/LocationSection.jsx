import React from 'react';
import { MapPin, Phone, Clock, CreditCard, ShieldCheck, Navigation, CheckCircle2, ChevronRight } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export default function LocationSection() {
  const mapEmbedUrl = `https://maps.google.com/maps?q=${clinicData.contact.geo.lat},${clinicData.contact.geo.lng}&z=16&output=embed`;

  return (
    <section id="contact" style={{ padding: '5.5rem 0', background: '#071527', color: '#ffffff' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge-pill badge-cyan" style={{ marginBottom: '1rem', background: 'rgba(0, 210, 255, 0.15)', color: '#00d2ff' }}>
            <MapPin size={14} />
            <span>Visit Us in Khammam</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, color: '#ffffff', marginBottom: '1rem' }}>
            Location, Working Hours & Contact
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94a3b8', lineHeight: 1.6 }}>
            Conveniently situated near Musthafa Nagar Circle on Station Road, Khammam. Open 24/7 for regular checkups and emergency dental treatments.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3rem', alignItems: 'start' }} className="location-grid">
          
          {/* Left Column Map & Directions */}
          <div>
            <div className="glass-panel-dark" style={{
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
              border: '1px solid rgba(0, 210, 255, 0.25)',
              marginBottom: '1.75rem'
            }}>
              {/* Map Iframe */}
              <iframe
                title="Ever Smile Dental Clinic Khammam Location Map"
                src={mapEmbedUrl}
                width="100%"
                height="340"
                style={{ border: 0, filter: 'contrast(1.05) saturate(1.1)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

              <div style={{ padding: '1.5rem', background: '#0d2341' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', marginBottom: '1rem' }}>
                  <MapPin size={22} color="#00d2ff" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#ffffff' }}>
                      {clinicData.name}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#cbd5e1', marginTop: '3px', lineHeight: 1.5 }}>
                      {clinicData.contact.address}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#00d2ff', marginTop: '4px', fontWeight: 600 }}>
                      Landmark: {clinicData.contact.landmark}
                    </div>
                  </div>
                </div>

                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${clinicData.contact.geo.lat},${clinicData.contact.geo.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ width: '100%', borderRadius: '12px' }}
                >
                  <Navigation size={18} />
                  <span>Get GPS Directions on Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column Working Hours & Payment Modes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            
            {/* Working Hours Card */}
            <div className="glass-panel-dark" style={{
              borderRadius: '24px',
              padding: '2rem',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <Clock size={22} color="#00d2ff" />
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff' }}>
                    Working Hours
                  </h3>
                  <div style={{ fontSize: '0.8rem', color: '#34d399', fontWeight: 600 }}>
                    10:00 AM – 8:00 PM (Mon-Sat) • Sunday Closed
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.9rem' }}>
                {[
                  { day: 'Monday', time: '10:00 AM – 8:00 PM' },
                  { day: 'Tuesday', time: '10:00 AM – 8:00 PM' },
                  { day: 'Wednesday', time: '10:00 AM – 8:00 PM' },
                  { day: 'Thursday', time: '10:00 AM – 8:00 PM' },
                  { day: 'Friday', time: '10:00 AM – 8:00 PM' },
                  { day: 'Saturday', time: '10:00 AM – 8:00 PM' },
                  { day: 'Sunday', time: 'Closed', closed: true }
                ].map(item => (
                  <div key={item.day} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0.75rem', background: 'rgba(255,255,255,0.04)', borderRadius: '8px' }}>
                    <span style={{ color: '#cbd5e1' }}>{item.day}:</span>
                    <span style={{ color: item.closed ? '#ef4444' : '#34d399', fontWeight: 700 }}>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods Card */}
            <div className="glass-panel-dark" style={{
              borderRadius: '24px',
              padding: '2rem',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <CreditCard size={22} color="#00d2ff" />
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff' }}>
                    Accepted Payment Options
                  </h3>
                  <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                    Hassle-free digital & cashless transactions
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {clinicData.payments.map((p, idx) => (
                  <span key={idx} style={{
                    fontSize: '0.825rem',
                    fontWeight: 600,
                    padding: '0.4rem 0.85rem',
                    borderRadius: '999px',
                    background: 'rgba(0, 210, 255, 0.12)',
                    color: '#00d2ff',
                    border: '1px solid rgba(0, 210, 255, 0.25)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}>
                    <CheckCircle2 size={12} />
                    {p.name}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .location-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
