import React, { useState } from 'react';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon, ShieldCheck } from 'lucide-react';
import { clinicData } from '../data/clinicData';

export default function FloatingGallery() {
  const [selectedFolder, setSelectedFolder] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [imageErrorMap, setImageErrorMap] = useState({});

  const getAssetUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    const cleanPath = url.startsWith('/') ? url.slice(1) : url;
    return `${import.meta.env.BASE_URL}${cleanPath}`;
  };

  // Filter photos based on active tab
  const filteredPhotos = clinicData.photos.filter(photo => {
    if (selectedFolder === 'All') return true;
    if (selectedFolder === 'Interior') return photo.category === 'Interior' || photo.tags.includes('interior');
    if (selectedFolder === 'Exterior') return photo.category === 'Exterior' || photo.tags.includes('exterior');
    if (selectedFolder === 'Latest') return photo.category === 'Latest' || photo.tags.includes('Latest');
    if (selectedFolder === 'By Owner') return photo.tags.includes('By Owner');
    if (selectedFolder === 'By User') return photo.tags.includes('By User');
    return true;
  });

  // Duplicate filtered photos array to ensure 100% seamless right-to-left marquee scroll without empty gaps
  const marqueePhotos = [...filteredPhotos, ...filteredPhotos, ...filteredPhotos];

  const handleImageError = (photoUrl, idx) => {
    setImageErrorMap(prev => ({
      ...prev,
      [idx]: clinicData.fallbackImages[idx % clinicData.fallbackImages.length]
    }));
  };

  const categories = [
    { key: 'All', label: 'All Photos', count: clinicData.photos.length },
    { key: 'Interior', label: 'Clinic Interior', count: 19 },
    { key: 'Exterior', label: 'Exterior & Storefront', count: 12 },
    { key: 'Latest', label: 'Latest Setup', count: 1 },
    { key: 'By Owner', label: 'By Owner', count: 8 }
  ];

  return (
    <section id="gallery" style={{ padding: '5.5rem 0', background: '#071527', color: '#ffffff', overflow: 'hidden' }}>
      
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 2.5rem auto' }}>
          <div className="badge-pill badge-cyan" style={{ marginBottom: '1rem', background: 'rgba(0, 210, 255, 0.15)', color: '#00d2ff' }}>
            <Sparkles size={14} />
            <span>Interactive Visual Experience</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, color: '#ffffff', marginBottom: '1rem' }}>
            Clinic Photo Gallery
          </h2>

          <p style={{ fontSize: '1.05rem', color: '#94a3b8', lineHeight: 1.6 }}>
            Explore our state-of-the-art dental facility on Station Road, Khammam. Featuring comfortable patient waiting lounges, sterilized examination chairs, and advanced dental diagnostic equipment.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setSelectedFolder(cat.key)}
              style={{
                padding: '0.65rem 1.4rem',
                borderRadius: '999px',
                fontSize: '0.9rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: selectedFolder === cat.key ? 'linear-gradient(135deg, #0088cc 0%, #00d2ff 100%)' : 'rgba(255, 255, 255, 0.08)',
                color: selectedFolder === cat.key ? '#ffffff' : '#cbd5e1',
                boxShadow: selectedFolder === cat.key ? '0 4px 15px rgba(0, 210, 255, 0.35)' : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <span>{cat.label}</span>
              <span style={{
                fontSize: '0.75rem',
                padding: '0.15rem 0.5rem',
                borderRadius: '999px',
                background: selectedFolder === cat.key ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.1)',
                fontWeight: 700
              }}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

      </div>

      {/* FLOATING RIGHT-TO-LEFT MARQUEE WITH INCREASED IMAGE SIZE */}
      <div className="marquee-wrapper" style={{ margin: '1rem 0 2rem 0' }}>
        <div className="marquee-track">
          {marqueePhotos.map((photo, idx) => {
            const displayUrl = imageErrorMap[idx] || photo.url;
            return (
              <div
                key={idx}
                className="gallery-card-large"
                onClick={() => setLightboxIndex(idx % filteredPhotos.length)}
              >
                <img
                  src={getAssetUrl(displayUrl)}
                  alt={photo.alt || `Ever Smile Dental Clinic Khammam Photo ${idx + 1}`}
                  onError={() => handleImageError(photo.url, idx)}
                  loading="lazy"
                />

                <div className="gallery-card-overlay">
                  <div className="gallery-card-tag">
                    <ImageIcon size={12} />
                    <span>{photo.category || 'Gallery'}</span>
                  </div>

                  <div className="gallery-card-title">
                    {photo.alt ? photo.alt : `Ever Smile Dental Clinic - ${photo.category || 'Interior'}`}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.6rem', fontSize: '0.8rem', color: '#00d2ff', fontWeight: 600 }}>
                    <span>Click to Expand</span>
                    <Maximize2 size={16} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Speed & Hover Guidance Note */}
      <div className="container" style={{ textAlign: 'center', marginTop: '1rem' }}>
        <p style={{ fontSize: '0.85rem', color: '#64748B', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldCheck size={14} color="#00d2ff" />
          <span>Photos automatically float right-to-left. Hover over any image to pause the scroll. Click image for full screen view.</span>
        </p>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="lightbox-modal" onClick={() => setLightboxIndex(null)}>
          
          {/* Close button */}
          <button
            onClick={() => setLightboxIndex(null)}
            style={{
              position: 'absolute',
              top: '1.5rem',
              right: '1.5rem',
              background: 'rgba(255, 255, 255, 0.15)',
              border: 'none',
              color: '#ffffff',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 1010
            }}
          >
            <X size={24} />
          </button>

          {/* Prev button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
            }}
            style={{
              position: 'absolute',
              left: '1.5rem',
              background: 'rgba(255, 255, 255, 0.15)',
              border: 'none',
              color: '#ffffff',
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 1010
            }}
          >
            <ChevronLeft size={28} />
          </button>

          {/* Lightbox Image Box */}
          <div className="lightbox-img-wrapper" onClick={(e) => e.stopPropagation()}>
            <img
              src={getAssetUrl(imageErrorMap[lightboxIndex] || filteredPhotos[lightboxIndex].url)}
              alt={filteredPhotos[lightboxIndex].alt || "Clinic detail"}
            />
            <div style={{
              background: 'rgba(7, 21, 39, 0.95)',
              padding: '1.25rem',
              color: '#ffffff',
              borderTop: '1px solid rgba(0, 210, 255, 0.3)',
              display: 'flex',
              justify: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div>
                <span className="badge-pill badge-cyan" style={{ marginBottom: '0.4rem' }}>
                  {filteredPhotos[lightboxIndex].category}
                </span>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: '#ffffff' }}>
                  {filteredPhotos[lightboxIndex].alt || "Ever Smile Dental Clinic - Khammam"}
                </div>
              </div>
              <div style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 600 }}>
                {lightboxIndex + 1} / {filteredPhotos.length}
              </div>
            </div>
          </div>

          {/* Next button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
            }}
            style={{
              position: 'absolute',
              right: '1.5rem',
              background: 'rgba(255, 255, 255, 0.15)',
              border: 'none',
              color: '#ffffff',
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 1010
            }}
          >
            <ChevronRight size={28} />
          </button>

        </div>
      )}

    </section>
  );
}
