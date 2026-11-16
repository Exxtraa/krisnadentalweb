import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Navigation } from 'lucide-react';
import './Header.css';

const Header = () => {
  const clinicDirectionsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=Krishna%20Dental%20%26%20Medical%20hub%2C%20Shiksha%20vihar%2C%20A-9%2C%20Ram%20Nagariya%20Rd%2C%20near%20SKIT%2C%20Jagatpura%2C%20Jaipur%2C%20Rajasthan%20302017';
  const location = useLocation();
  const isMedicalRoute = location.pathname === '/medical';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''} ${isMedicalRoute ? 'medical-mode' : ''}`}>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="contact-info-top">
            <a
              href={clinicDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="top-location-link"
            >
              📍Shiksha vihar, A-9, Ram Nagariya Rd, near SKIT, Jagatpura, Jaipur, Rajasthan 302017
            </a>
          </div>
          <div className="social-links-top">
            <a
              href={clinicDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Get directions to Krishna Dental and Medical hub"
            >
              <Navigation size={16} />
            </a>
          </div>
        </div>
      </div>
      <div className="main-nav">
        <div className="container nav-inner">
          <Link to="/" className="logo">
            <img
              src={`${import.meta.env.BASE_URL}krishna-clinic-logo.jpg`}
              alt=""
              className="logo-image"
            />
            <span style={{ color: scrolled || isMedicalRoute ? '#000' : 'white' }}>
              Krishna Dental &amp; Medical hub
            </span>
          </Link>
          
          <div id="primary-navigation" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <Link to={{ pathname: '/', hash: '#home' }}>Home</Link>
            <Link to={{ pathname: '/', hash: '#services' }}>Services</Link>
            <Link to="/medical" className={isMedicalRoute ? 'active-link' : ''}>Homecare</Link>
            <Link to={{ pathname: '/', hash: '#reviews' }}>Reviews</Link>
            <Link to={{ pathname: '/', hash: '#contact' }}>Contact</Link>
            <Link to={{ pathname: '/', hash: '#book-now' }} className="btn-primary nav-btn">Book Appointment</Link>
          </div>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
