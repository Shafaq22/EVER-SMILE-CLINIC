import React, { useState } from 'react';
import { Star, MessageSquare, Plus, CheckCircle2, UserCheck, ShieldCheck } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export default function ReviewsSection({ onOpenReviewModal }) {
  const [reviewsList, setReviewsList] = useState(clinicData.reviews);

  return (
    <section id="reviews" style={{ padding: '5.5rem 0', background: '#ffffff' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge-pill badge-gold" style={{ marginBottom: '1rem' }}>
            <Star size={14} fill="#b45309" color="#b45309" />
            <span>Verified Patient Feedback</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
            What Our Patients Say
          </h2>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Real experiences from patients treated at Ever Smile Dental Clinic, Station Road, Khammam.
          </p>
        </div>

        {/* Rating Summary Bar */}
        <div className="glass-panel" style={{
          maxWidth: '850px',
          margin: '0 auto 3.5rem auto',
          borderRadius: '20px',
          padding: '1.75rem 2.5rem',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          border: '1px solid var(--border-light)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1 }}>
              4.6
            </div>
            <div>
              <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.2rem' }}>
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                Based on 14 Justdial verified patient reviews
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#10b981', fontWeight: 600, fontSize: '0.9rem' }}>
              <ShieldCheck size={18} />
              <span>100% Verified Care</span>
            </div>

            <button className="btn-secondary" onClick={onOpenReviewModal} style={{ fontSize: '0.9rem' }}>
              <Plus size={16} />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '2rem'
        }}>
          {reviewsList.map(review => (
            <div
              key={review.id}
              className="glass-panel"
              style={{
                borderRadius: '20px',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                border: '1px solid #e2e8f0',
                background: '#f8fafc'
              }}
            >
              <div>
                {/* Header author info */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #0088cc 0%, #00d2ff 100%)',
                      color: '#ffffff',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.1rem'
                    }}>
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>
                        {review.author}
                      </div>
                      <div style={{ fontSize: '0.775rem', color: 'var(--text-light)' }}>
                        {review.date}
                      </div>
                    </div>
                  </div>

                  {/* Rating stars */}
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {[...Array(Number(review.rating) || 5)].map((_, i) => (
                      <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.65, fontStyle: 'italic', marginBottom: '1.25rem' }}>
                  "{review.text}"
                </p>
              </div>

              {/* Tags */}
              {review.tags && review.tags.length > 0 && (
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                  {review.tags.map((tag, idx) => (
                    <span key={idx} style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px',
                      background: '#e0f2fe',
                      color: '#0077b6'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
