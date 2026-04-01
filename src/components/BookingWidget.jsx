import React, { useEffect } from 'react';
import './BookingWidget.css';

const BookingWidget = () => {
  useEffect(() => {
    const scriptId = 'calendly-widget-script';

    const initCalendly = () => {
      if (window.Calendly && typeof window.Calendly.initInlineWidgets === 'function') {
        window.Calendly.initInlineWidgets();
      }
    };

    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      initCalendly();
      return;
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.onload = initCalendly;
    document.body.appendChild(script);
  }, []);

  return (
    <section id="book-now" className="booking-section">
      <div className="container">
        <div className="booking-header fade-in">
          <h2 className="booking-title">Book Your Visit</h2>
          <p className="booking-subtitle">Choose your preferred time and schedule your consultation instantly.</p>
        </div>

        <div
          className="calendly-inline-widget"
          data-url="https://calendly.com/arpitxtraa69/30min"
          style={{ width: '100%', minWidth: '0', height: '700px' }}
        ></div>
      </div>
    </section>
  );
};

export default BookingWidget;