import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, CheckCircle2, Clock, MapPin, UserCheck } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export default function AboutSection({ onOpenAppointment }) {
  return (
    <section id="about" style={{ padding: '5.5rem 0', background: '#ffffff' }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="about-grid">
          
          {/* Left Column Image / Visual Feature Matrix */}
          <div>
            <div style={{ position: 'relative' }}>
              <div style={{
                borderRadius: '28px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid var(--border-light)'
              }}>
                <img 
                  src="https://images.jdmagicbox.com/comp/khammam/u3/9999p8742.8742.220512151431.u4u3/catalogue/ever-smile-dental-clinic-khammam-ho-khammam-dentists-6gluyxjphh.jpg" 
                  alt="Ever Smile Dental Clinic Examination Room Khammam"
                  style={{ width: '100%', height: '420px', objectFit: 'cover', display: 'block' }}
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80";
                  }}
                />
              </div>

              {/* Floating Stat Badge */}
              <div style={{
                position: 'absolute',
                bottom: '-25px',
                right: '25px',
                background: 'linear-gradient(135deg, #071527 0%, #0e2b4f 100%)',
                color: '#ffffff',
                padding: '1.25rem 1.75rem',
                borderRadius: '20px',
                boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                border: '1px solid rgba(0, 210, 255, 0.3)'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'rgba(0, 210, 255, 0.2)',
                  color: '#00d2ff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Award size={26} />
                </div>
                <div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
                    5 Star Patient Care
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '3px' }}>
                    Est. 2021 • Station Road, Khammam
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column Text Narrative */}
          <div>
            <div className="badge-pill badge-cyan" style={{ marginBottom: '1rem' }}>
              <UserCheck size={14} />
              <span>About Ever Smile Dental Clinic</span>
            </div>

            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.6rem)', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1.25rem' }}>
              Dedicated to Transform Smiles & Restore Confidence
            </h2>

            <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              Ever Smile Dental Clinic is a premier destination for comprehensive dental care in Khammam, Telangana. Under the expert leadership of <strong>Dr. G Naveen Kumar (Managing Director)</strong>, our clinic provides an extensive array of general, surgical, and cosmetic dental treatments tailored to every age group.
            </p>

            <p style={{ fontSize: '0.975rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '2rem' }}>
              We prioritize patient comfort and strict clinical hygiene above all. Equipped with modern digital diagnostic tools, rotary endodontic equipment, and advanced laser systems, we guarantee high-accuracy diagnoses and painless procedures.
            </p>

            {/* Core Values / Features grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem', marginBottom: '2.25rem' }}>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                  <ShieldCheck size={18} color="#0088cc" />
                  <span>Strict Sterilization</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Hospital-grade autoclaving & single-use consumable kits.
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                  <Clock size={18} color="#10b981" />
                  <span>Clinic Timings</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Mon-Sat: 10:00 AM – 8:00 PM (Sunday Closed).
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                  <Sparkles size={18} color="#0088cc" />
                  <span>Laser Technology</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Painless soft-tissue laser treatments & fast healing.
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                  <Heart size={18} color="#f59e0b" />
                  <span>Empathetic Care</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Transparent communication & zero treatment anxiety.
                </div>
              </div>
            </div>

            <button className="btn-primary" onClick={() => onOpenAppointment()}>
              <span>Book Your Consultation Today</span>
            </button>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}
