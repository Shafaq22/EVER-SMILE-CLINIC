import React, { useState } from 'react';
import { Phone, MessageCircle, X } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export default function FloatingActions() {
  const [hoveredBtn, setHoveredBtn] = useState(null);

  const phoneNum = clinicData.contact.phone;
  const whatsappNum = clinicData.contact.whatsapp || '917893689709';

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.85rem',
      alignItems: 'flex-end'
    }}>
      
      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${whatsappNum}?text=Hello%20Ever%20Smile%20Dental%20Clinic,%20I%20would%20like%20to%20book%20an%20appointment.`}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHoveredBtn('whatsapp')}
        onMouseLeave={() => setHoveredBtn(null)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          padding: hoveredBtn === 'whatsapp' ? '0.75rem 1.25rem' : '0.75rem',
          borderRadius: '999px',
          background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
          color: '#ffffff',
          textDecoration: 'none',
          boxShadow: '0 6px 20px rgba(37, 211, 102, 0.45)',
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          cursor: 'pointer'
        }}
        aria-label="Chat on WhatsApp"
      >
        {/* Clean WhatsApp Vector SVG Icon (No Emojis!) */}
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>

        <span style={{
          fontWeight: 700,
          fontSize: '0.9rem',
          whiteSpace: 'nowrap',
          display: hoveredBtn === 'whatsapp' ? 'inline' : 'none'
        }}>
          WhatsApp Us
        </span>
      </a>

      {/* Call Floating Button */}
      <a
        href={`tel:${phoneNum}`}
        onMouseEnter={() => setHoveredBtn('call')}
        onMouseLeave={() => setHoveredBtn(null)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          padding: hoveredBtn === 'call' ? '0.75rem 1.25rem' : '0.75rem',
          borderRadius: '999px',
          background: 'linear-gradient(135deg, #0088cc 0%, #00d2ff 100%)',
          color: '#ffffff',
          textDecoration: 'none',
          boxShadow: '0 6px 20px rgba(0, 136, 204, 0.45)',
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          cursor: 'pointer'
        }}
        aria-label="Call Clinic"
      >
        <Phone size={24} />

        <span style={{
          fontWeight: 700,
          fontSize: '0.9rem',
          whiteSpace: 'nowrap',
          display: hoveredBtn === 'call' ? 'inline' : 'none'
        }}>
          Call {phoneNum}
        </span>
      </a>

    </div>
  );
}
