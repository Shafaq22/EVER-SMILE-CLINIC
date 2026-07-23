import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ChevronRight, ArrowRight, ShieldCheck, Activity, Zap, FileText, X, Clock, Calendar } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export default function ServicesSection({ onOpenAppointment }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedService, setSelectedService] = useState(null);

  const getAssetUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    const cleanPath = url.startsWith('/') ? url.slice(1) : url;
    return `${import.meta.env.BASE_URL}${cleanPath}`;
  };

  const categories = ['All', 'Treatment', 'Services', 'Procedures', 'Surgery', 'Specialized'];

  const filteredServices = clinicData.services.filter(s => {
    if (activeCategory === 'All') return true;
    return s.category === activeCategory;
  });

  return (
    <section id="services" style={{ padding: '5.5rem 0', background: '#f8fafc' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3rem auto' }}>
          <div className="badge-pill badge-cyan" style={{ marginBottom: '1rem' }}>
            <Zap size={14} />
            <span>Comprehensive Dental Treatments</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
            Advanced Dental Solutions in Khammam
          </h2>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            From single-visit Root Canal Treatments to Laser Surgeries and Cosmetic Laminates, we combine high precision with patient comfort under Dr. G Naveen Kumar.
          </p>
        </div>

        {/* Filter Categories */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.65rem 1.4rem',
                borderRadius: '999px',
                fontSize: '0.9rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                background: activeCategory === cat ? 'linear-gradient(135deg, #0088cc 0%, #00b4d8 100%)' : '#ffffff',
                color: activeCategory === cat ? '#ffffff' : 'var(--text-muted)',
                boxShadow: activeCategory === cat ? '0 4px 14px rgba(0, 136, 204, 0.35)' : 'var(--shadow-sm)',
                border: activeCategory === cat ? 'none' : '1px solid var(--border-light)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '2rem'
        }}>
          {filteredServices.map(service => (
            <div
              key={service.id}
              className="glass-panel"
              style={{
                borderRadius: '24px',
                padding: '0',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                transition: 'transform 0.35s ease, box-shadow 0.35s ease',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                background: '#ffffff',
                border: '1px solid #e2e8f0'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
              }}
              onClick={() => setSelectedService(service)}
            >
              {/* Card Image Header */}
              {service.image && (
                <div style={{
                  position: 'relative',
                  width: '100%',
                  height: '210px',
                  overflow: 'hidden',
                  background: '#071527'
                }}>
                  <img
                    src={getAssetUrl(service.image)}
                    alt={service.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.06)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />

                  {/* Gradient Overlay for Text Readability */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(7, 21, 39, 0.8) 0%, rgba(7, 21, 39, 0.1) 60%, transparent 100%)'
                  }}></div>

                  {/* Top Badges */}
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    right: '1rem',
                    display: 'flex',
                    justify: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span className="badge-pill" style={{ background: 'rgba(7, 21, 39, 0.85)', backdropFilter: 'blur(8px)', color: '#00d2ff', border: '1px solid rgba(0, 210, 255, 0.3)' }}>
                      {service.category}
                    </span>
                    {service.badge && (
                      <span className="badge-pill" style={{ background: 'rgba(16, 185, 129, 0.9)', color: '#ffffff', fontWeight: 700 }}>
                        {service.badge}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Card Body Content */}
              <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  {/* Title */}
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.75rem', lineHeight: 1.3 }}>
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {service.description}
                  </p>

                  {/* Features bullet points */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    {service.features.map((feat, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-main)' }}>
                        <CheckCircle2 size={16} color="#0088cc" style={{ flexShrink: 0 }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Action */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.25rem', borderTop: '1px solid var(--border-light)' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--primary)' }}>
                    View Full Details & Care
                  </span>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'var(--primary-light)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <ArrowRight size={18} />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div className="modal-backdrop" onClick={() => setSelectedService(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '0', overflow: 'hidden' }}>
            
            {/* Modal Image Header */}
            {selectedService.image && (
              <div style={{ position: 'relative', height: '240px', background: '#071527' }}>
                <img
                  src={getAssetUrl(selectedService.image)}
                  alt={selectedService.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(7, 21, 39, 0.95) 0%, transparent 80%)'
                }}></div>

                <button
                  onClick={() => setSelectedService(null)}
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(7, 21, 39, 0.7)',
                    border: 'none',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: '#ffffff'
                  }}
                >
                  <X size={20} />
                </button>
              </div>
            )}

            <div style={{ padding: '2rem 2.25rem 2.25rem 2.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <span className="badge-pill badge-cyan">{selectedService.category}</span>
                <span className="badge-pill badge-emerald">Mon-Sat: 10am–8pm</span>
              </div>

              <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
                {selectedService.title}
              </h3>

              <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {selectedService.description}
              </p>

              <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '1.75rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-main)' }}>
                  Key Clinical Advantages:
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                  {selectedService.features.map((feat, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                      <CheckCircle2 size={16} color="#10b981" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  className="btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setSelectedService(null);
                    onOpenAppointment(selectedService.title);
                  }}
                >
                  <Calendar size={18} />
                  <span>Book Treatment Appointment</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
