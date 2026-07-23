import React from 'react';
import { Award, Calendar, CheckCircle2, ShieldCheck, Stethoscope, Star, Phone } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export default function DoctorsSection({ onOpenAppointment }) {
  return (
    <section id="doctors" style={{ padding: '5.5rem 0', background: 'linear-gradient(180deg, #f8fafc 0%, #edf2f7 100%)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3rem auto' }}>
          <div className="badge-pill badge-cyan" style={{ marginBottom: '1rem' }}>
            <Stethoscope size={14} />
            <span>Clinical Leadership</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
            Meet Our Senior Dental Specialist
          </h2>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Our clinic is guided by expert clinical expertise, compassionate patient care, and continuous adoption of modern dental technology.
          </p>
        </div>

        {/* Full-width Clean Doctor Card (Without Photo Image) */}
        <div className="glass-panel" style={{
          maxWidth: '860px',
          margin: '0 auto',
          borderRadius: '28px',
          padding: '3rem',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid rgba(255, 255, 255, 0.9)',
          background: '#ffffff'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
              <span className="badge-pill badge-emerald">
                <ShieldCheck size={14} />
                Managing Director
              </span>
              <span className="badge-pill badge-cyan">
                Mon-Sat: 10:00 AM – 8:00 PM
              </span>
              <span className="badge-pill badge-gold">
                <Star size={14} fill="#b45309" color="#b45309" />
                4.6 / 5 Rating (14 Reviews)
              </span>
            </div>

            <h3 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
              Dr. G Naveen Kumar
            </h3>

            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '1.5rem' }}>
              Senior Dental Surgeon & Endodontic Specialist
            </div>

            <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '2rem' }}>
              Dr. G Naveen Kumar is highly revered by patients across Khammam for his gentle clinical approach, accurate diagnosis, and thorough explanations of treatment steps and long-term oral care. Under his leadership, Ever Smile Dental Clinic specializes in single-visit Root Canals (RCT), Soft Tissue Laser Procedures, Fixed Ceramic Crown Restorations, and Emergency Interventions.
            </p>

            {/* Specializations list */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem',
              marginBottom: '2.25rem',
              background: '#f8fafc',
              padding: '1.5rem',
              borderRadius: '20px',
              border: '1px solid #e2e8f0'
            }} className="spec-grid">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.95rem', color: 'var(--text-main)', fontWeight: 600 }}>
                <CheckCircle2 size={18} color="#0088cc" />
                <span>Single-Visit Root Canal (RCT)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.95rem', color: 'var(--text-main)', fontWeight: 600 }}>
                <CheckCircle2 size={18} color="#0088cc" />
                <span>Advanced Laser Dental Surgery</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.95rem', color: 'var(--text-main)', fontWeight: 600 }}>
                <CheckCircle2 size={18} color="#0088cc" />
                <span>Ceramic Crowns & Bridges Fixing</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.95rem', color: 'var(--text-main)', fontWeight: 600 }}>
                <CheckCircle2 size={18} color="#0088cc" />
                <span>Impacted Wisdom Tooth Extraction</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={() => onOpenAppointment()} style={{ padding: '0.95rem 2rem', fontSize: '1rem' }}>
                <Calendar size={18} />
                <span>Book Consultation with Dr. Naveen</span>
              </button>

              <a href={`tel:${clinicData.contact.phone}`} className="btn-secondary" style={{ padding: '0.95rem 1.75rem', fontSize: '1rem' }}>
                <Phone size={18} />
                <span>Call Doctor: 7893689709</span>
              </a>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 600px) {
          .spec-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
