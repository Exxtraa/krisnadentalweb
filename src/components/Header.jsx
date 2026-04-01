import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Stethoscope, Menu, X, Navigation } from 'lucide-react';
import './Header.css';

const Header = () => {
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
            <span>📍Shiksha vihar, A-9, Ram Nagariya Rd, near SKIT, Jagatpura, Jaipur, Rajasthan 302017</span>
            <span>✉️ contact@Dental365.com</span>
          </div>
          <div className="social-links-top">
            <a href="#map-location" aria-label="Go to map location">
              <Navigation size={16} />
            </a>
          </div>
        </div>
      </div>
      <div className="main-nav">
        <div className="container nav-inner">
          <Link to="/" className="logo">
            <Stethoscope size={32} color={scrolled || isMedicalRoute ? 'var(--primary)' : 'white'} />
            <span style={{ color: scrolled || isMedicalRoute ? '#000' : 'white' }}>Krishna Dental & Medical hub</span>
          </Link>
          
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <Link to={{ pathname: '/', hash: '#home' }}>Home</Link>
            <Link to={{ pathname: '/', hash: '#services' }}>Services</Link>
            <Link to={{ pathname: '/', hash: '#doctors' }}>Doctors</Link>
            <Link to={{ pathname: '/', hash: '#reviews' }}>Reviews</Link>
            <Link to="/medical" className={isMedicalRoute ? 'active-link' : ''}>Medical</Link>
            <Link to={{ pathname: '/', hash: '#book-now' }} className="btn-primary nav-btn">Find Schedule</Link>
          </div>

          <div className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
