import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Globe, Navigation, Camera, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const clinicPhone = '+918741089138';
  const alternatePhone = '+919887136874';

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          
          {/* Column 1: Clinic Info */}
          <div className="footer-col fade-in">
            <h3 className="footer-logo">
              <img
                src={`${import.meta.env.BASE_URL}krishna-clinic-logo.jpg`}
                alt=""
                className="footer-logo-image"
              />
              <span>Krishna Dental &amp; Medical hub</span>
            </h3>
            <p className="footer-text">
              Dental, medical and homecare services in Jagatpura, Jaipur.
            </p>
            <div className="social-links">
              <span className="social-icon"><Globe size={18} /></span>
              <span className="social-icon"><Navigation size={18} /></span>
              <span className="social-icon"><Camera size={18} /></span>
              <span className="social-icon"><MessageCircle size={18} /></span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col fade-in">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to={{ pathname: '/', hash: '#home' }}>Home</Link></li>
              <li><Link to={{ pathname: '/', hash: '#services' }}>About Us</Link></li>
              <li><Link to={{ pathname: '/', hash: '#doctors' }}>Our Dentists</Link></li>
              <li><Link to={{ pathname: '/', hash: '#results' }}>Before & After</Link></li>
              <li><Link to="/medical">Medical Facilities</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div id="contact" className="footer-col fade-in">
            <h4 className="footer-title">Contact Us</h4>
            <ul className="contact-list">
              <li>
                <MapPin size={20} className="contact-icon" />
                <span>Shiksha vihar, A-9, Ram Nagariya Rd, near SKIT, Jagatpura, Jaipur, Rajasthan 302017</span>
              </li>
              <li>
                <a href={`tel:${clinicPhone}`} className="footer-phone-link">
                  <Phone size={20} className="contact-icon" />
                  <span>+91 87410 89138</span>
                </a>
              </li>
              <li>
                <a href={`tel:${alternatePhone}`} className="footer-phone-link">
                  <Phone size={20} className="contact-icon" />
                  <span>Alternate: +91 98871 36874</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Map Location */}
          <div id="map-location" className="footer-col map-col fade-in">
            <h4 className="footer-title">Map Location</h4>
            <div className="map-container">
              <iframe
                title="Location Map"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d23702.92118178433!2d75.8678468!3d26.8080572!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396dc92d74acc707%3A0xf40d018f4db5cb29!2sKrishna%20Dental%20%26%20Medical%20hub!5e1!3m2!1sen!2sin!4v1775080048279!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>

        <div className="footer-bottom text-center">
          <p>&copy; {new Date().getFullYear()} Krishna Dental & Medical hub. All Rights Reserved.</p>
          <nav className="footer-crawler-links" aria-label="Crawler information">
            <a href={`${import.meta.env.BASE_URL}robots.txt`}>Robots.txt</a>
            <a href={`${import.meta.env.BASE_URL}llms.txt`}>AI/LLM information</a>
          </nav>
        </div>
      </div>

      <div className="floating-contact-group">
        <Link
          to="/medical"
          className="homecare-float-link"
          aria-label="Need services at your home? Go to Homecare"
        >
          Need services at your home?
        </Link>
        <a
          href="https://wa.me/918741089138?text=Hello%2C%20I%20have%20a%20dental%20enquiry.%20Could%20you%20please%20share%20information%20about%20your%20dental%20services%3F"
          className="whatsapp-float"
          target="_blank"
          rel="noreferrer"
          aria-label="Send a dental enquiry on WhatsApp"
        >
          <svg
            viewBox="0 0 32 32"
            width="24"
            height="24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M16 3.5a12 12 0 0 0-10.3 18.2L4.2 28l6.5-1.7A12 12 0 1 0 16 3.5Z"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <path
              d="M21.2 18.2c-.3-.15-1.8-.9-2.1-1-.3-.1-.5-.15-.7.15-.2.3-.8 1-.95 1.2-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
              fill="currentColor"
            />
          </svg>
        </a>
      </div>

    </footer>
  );
};

export default Footer;
