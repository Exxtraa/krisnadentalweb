import React from 'react';
import './BookingWidget.css';

const BookingWidget = () => {
  return (
    <section id="book-now" className="booking-section">
      <div className="container">
        <div className="booking-header fade-in">
          <h2 className="booking-title">Book Your Visit</h2>
          <p className="booking-subtitle">Choose your preferred time and schedule your consultation instantly.</p>
        </div>

        <div className="calendly-inline-widget" style={{ width: '100%', minWidth: '0', height: '700px' }}>
          <iframe
            title="Book your appointment on Calendly"
            src="https://calendly.com/arpitxtraa69/30min?hide_event_type_details=1&hide_gdpr_banner=1"
            width="100%"
            height="700"
            frameBorder="0"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default BookingWidget;