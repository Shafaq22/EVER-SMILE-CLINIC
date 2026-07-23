import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import FloatingGallery from './components/FloatingGallery';
import DoctorsSection from './components/DoctorsSection';
import ReviewsSection from './components/ReviewsSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import AppointmentModal from './components/AppointmentModal';
import ReviewModal from './components/ReviewModal';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const handleOpenAppointment = (serviceName = '') => {
    setSelectedService(serviceName);
    setAppointmentModalOpen(true);
  };

  return (
    <div className="app-root">
      {/* Navigation Header */}
      <Navbar onOpenAppointment={() => handleOpenAppointment()} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Banner */}
        <Hero onOpenAppointment={() => handleOpenAppointment()} />

        {/* About Clinic & Dr Naveen Kumar */}
        <AboutSection onOpenAppointment={() => handleOpenAppointment()} />

        {/* Services & Treatments */}
        <ServicesSection onOpenAppointment={(srv) => handleOpenAppointment(srv)} />

        {/* Senior Doctor Showcase */}
        <DoctorsSection onOpenAppointment={() => handleOpenAppointment()} />

        {/* Floating Right-to-Left Dental Gallery (Positioned right after Senior Doctor Showcase) */}
        <FloatingGallery />

        {/* Patient Reviews & Ratings */}
        <ReviewsSection onOpenReviewModal={() => setReviewModalOpen(true)} />

        {/* Location Map, Hours & Payment Modes */}
        <LocationSection />
      </main>

      {/* Footer */}
      <Footer onOpenAppointment={() => handleOpenAppointment()} />

      {/* Floating Call & WhatsApp Action Buttons at Right Bottom Corner */}
      <FloatingActions />

      {/* Interactive Appointment Modal */}
      {appointmentModalOpen && (
        <AppointmentModal
          initialService={selectedService}
          onClose={() => setAppointmentModalOpen(false)}
        />
      )}

      {/* Interactive Review Modal */}
      {reviewModalOpen && (
        <ReviewModal
          onClose={() => setReviewModalOpen(false)}
        />
      )}
    </div>
  );
}
