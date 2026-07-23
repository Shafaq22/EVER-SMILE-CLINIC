import React from 'react';
import { Calendar, PhoneCall, Star, Clock } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export default function Hero({ onOpenAppointment }) {
  return (
    <section style={{
      position: 'relative',
      width: '100%',
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      background: '#000000'
    }}>
      {/* 100% Clear & High Contrast Background Video - SMILE12.mp4 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
          filter: 'brightness(1.08) contrast(1.08) saturate(1.1)'
        }}
      >
        <source src={`${import.meta.env.BASE_URL}videos/smile12.mp4`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Ultra Subtle Gradient Overlay for Text Readability without Dimming Video */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(90deg, rgba(4, 13, 24, 0.65) 0%, rgba(4, 13, 24, 0.3) 45%, rgba(0, 0, 0, 0.05) 100%)',
        zIndex: 2,
        pointerEvents: 'none'
      }}></div>

      {/* Left-Aligned High-Contrast Text Content */}
      <div className="container" style={{ position: 'relative', zIndex: 3, padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: '680px' }}>
          
          {/* Top Rating & Hours Pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <div className="badge-pill" style={{ background: 'rgba(7, 21, 39, 0.85)', color: '#00d2ff', border: '1px solid rgba(0, 210, 255, 0.5)', backdropFilter: 'blur(12px)', boxShadow: '0 4px 15px rgba(0,0,0,0.5)' }}>
              <Star size={14} fill="#f59e0b" color="#f59e0b" />
              <span style={{ fontWeight: 700 }}>4.6 / 5 Rating (14 Reviews)</span>
            </div>

            <div className="badge-pill" style={{ background: 'rgba(7, 21, 39, 0.85)', color: '#34d399', border: '1px solid rgba(52, 211, 153, 0.5)', backdropFilter: 'blur(12px)', boxShadow: '0 4px 15px rgba(0,0,0,0.5)' }}>
              <Clock size={14} />
              <span style={{ fontWeight: 700 }}>Mon-Sat: 10am–8pm</span>
            </div>
          </div>

          {/* Headline with Strong Text Shadow */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            color: '#ffffff',
            marginBottom: '1.25rem',
            letterSpacing: '-0.03em',
            textShadow: '0 4px 20px rgba(0,0,0,0.9), 0 2px 6px rgba(0,0,0,0.9)'
          }}>
            Premier Dental Care & <br />
            <span style={{ color: '#ffffff' }}>
              Radiant Smiles in Khammam
            </span>
          </h1>

          {/* Sub-headline Text */}
          <p style={{
            fontSize: '1.2rem',
            color: '#ffffff',
            lineHeight: 1.65,
            marginBottom: '2.25rem',
            textShadow: '0 3px 12px rgba(0,0,0,0.95), 0 1px 4px rgba(0,0,0,0.9)',
            fontWeight: 600
          }}>
            Led by <strong>Dr. G Naveen Kumar</strong> (Managing Director). Specializing in <strong>Painless Root Canals (RCT)</strong>, <strong>Laser Dentistry</strong>, <strong>Ceramic Crowns</strong>, and <strong>Cosmetic Dental Laminates</strong> on Station Road, Khammam.
          </p>

          {/* Call to Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <button
              className="btn-primary"
              onClick={onOpenAppointment}
              style={{
                padding: '1.1rem 2.5rem',
                fontSize: '1.05rem',
                boxShadow: '0 8px 25px rgba(0, 136, 204, 0.6)'
              }}
            >
              <Calendar size={20} />
              <span>Book Appointment</span>
            </button>

            <a
              href={`tel:${clinicData.contact.phone}`}
              className="btn-secondary"
              style={{
                background: 'rgba(7, 21, 39, 0.85)',
                color: '#ffffff',
                borderColor: 'rgba(0, 210, 255, 0.5)',
                backdropFilter: 'blur(12px)',
                padding: '1.1rem 2.25rem',
                fontSize: '1.05rem',
                boxShadow: '0 6px 20px rgba(0,0,0,0.5)'
              }}
            >
              <PhoneCall size={20} color="#00d2ff" />
              <span>Call 7893689709</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
