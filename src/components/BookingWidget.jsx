import React, { useEffect, useRef, useState } from 'react';
import './BookingWidget.css';

const calendlyUrl = 'https://calendly.com/krishnahelthcare87/new-meeting';
const calendlyScriptUrl = 'https://assets.calendly.com/assets/external/widget.js';
let calendlyScriptPromise;

const loadCalendlyScript = () => {
  if (window.Calendly?.initInlineWidget) {
    return Promise.resolve(window.Calendly);
  }

  if (!calendlyScriptPromise) {
    calendlyScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = calendlyScriptUrl;
      script.async = true;
      script.onload = () => {
        if (window.Calendly?.initInlineWidget) {
          resolve(window.Calendly);
        } else {
          calendlyScriptPromise = undefined;
          reject(new Error('Calendly loaded without its inline widget API.'));
        }
      };
      script.onerror = () => {
        calendlyScriptPromise = undefined;
        reject(new Error('Unable to load the Calendly booking widget.'));
      };
      document.body.appendChild(script);
    });
  }

  return calendlyScriptPromise;
};

const BookingWidget = () => {
  const widgetRef = useRef(null);
  const [widgetError, setWidgetError] = useState(false);

  useEffect(() => {
    let active = true;
    const parentElement = widgetRef.current;

    loadCalendlyScript()
      .then((calendly) => {
        if (active && parentElement && !parentElement.querySelector('iframe')) {
          calendly.initInlineWidget({ url: calendlyUrl, parentElement });
        }
      })
      .catch(() => {
        if (active) {
          setWidgetError(true);
        }
      });

    return () => {
      active = false;
      if (parentElement) {
        parentElement.replaceChildren();
      }
    };
  }, []);

  return (
    <section id="book-now" className="booking-section">
      <div className="container">
        <div className="booking-header fade-in">
          <h2 className="booking-title">Book Your Visit</h2>
          <p className="booking-subtitle">Choose your preferred time and schedule your consultation instantly.</p>
        </div>

        <div
          ref={widgetRef}
          className="calendly-inline-widget"
          data-url={calendlyUrl}
          aria-label="Calendly appointment scheduler"
        >
          {widgetError && (
            <p className="calendly-error" role="alert">
              The booking calendar could not be loaded.{' '}
              <a href={calendlyUrl} target="_blank" rel="noreferrer">
                Open Calendly to book an appointment.
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default BookingWidget;