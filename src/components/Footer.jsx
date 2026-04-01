import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, Navigation, Camera, MessageCircle, ArrowUp } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          
          {/* Column 1: Clinic Info */}
          <div className="footer-col fade-in">
            <h3 className="footer-logo">🦷 Krishna Dental & Medical hub</h3>
            <p className="footer-text">
              Providing world-class and advanced dental care for you and your family. Your smile is our top priority.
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
          <div className="footer-col fade-in">
            <h4 className="footer-title">Contact Us</h4>
            <ul className="contact-list">
              <li>
                <MapPin size={20} className="contact-icon" />
                <span>Shiksha vihar, A-9, Ram Nagariya Rd, near SKIT, Jagatpura, Jaipur, Rajasthan 302017</span>
              </li>
              <li>
                <Phone size={20} className="contact-icon" />
                <span>+91 8384016898</span>
              </li>
              <li>
                <Mail size={20} className="contact-icon" />
                <span>contact@dental362.com</span>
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
        </div>
      </div>

      <button onClick={scrollToTop} className="back-to-top visible" aria-label="Back to Top">
        <ArrowUp size={24} />
      </button>

    </footer>
  );
};

export default Footer;
