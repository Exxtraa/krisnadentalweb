import React from 'react';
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
            <h3 className="footer-logo">🦷 DENTAL 362</h3>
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
              <li><a href="#home">Home</a></li>
              <li><a href="#services">About Us</a></li>
              <li><a href="#doctors">Our Dentists</a></li>
              <li><a href="#results">Before & After</a></li>
              <li><a href="#pages">Pricing & Plans</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="footer-col fade-in">
            <h4 className="footer-title">Contact Us</h4>
            <ul className="contact-list">
              <li>
                <MapPin size={20} className="contact-icon" />
                <span>123 Brooklyn, New York, 114115, US</span>
              </li>
              <li>
                <Phone size={20} className="contact-icon" />
                <span>1 (990) 855-777</span>
              </li>
              <li>
                <Mail size={20} className="contact-icon" />
                <span>contact@dental362.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Map Location */}
          <div className="footer-col map-col fade-in">
            <h4 className="footer-title">Map Location</h4>
            <div className="map-container">
              <iframe
                title="Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1614144456578!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

        </div>

        <div className="footer-bottom text-center">
          <p>&copy; {new Date().getFullYear()} DENTAL 362. All Rights Reserved.</p>
        </div>
      </div>

      <button onClick={scrollToTop} className="back-to-top visible" aria-label="Back to Top">
        <ArrowUp size={24} />
      </button>

    </footer>
  );
};

export default Footer;
