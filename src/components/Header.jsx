import React, { useState, useEffect } from 'react';
import { Stethoscope, Menu, X, Globe, Navigation, Camera, MessageCircle } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="contact-info-top">
            <span>📍Shop 65, Jagatpura, Jaipur, Rajasthan 302017</span>
            <span>✉️ contact@Dental365.com</span>
          </div>
          <div className="social-links-top">
            <Globe size={16} />
            <Navigation size={16} />
            <Camera size={16} />
            <MessageCircle size={16} />
          </div>
        </div>
      </div>
      <div className="main-nav">
        <div className="container nav-inner">
          <div className="logo">
            <Stethoscope size={32} color={scrolled ? 'var(--primary)' : 'white'} />
            <span style={{ color: scrolled ? '#000' : 'white' }}>Demo 365</span>
          </div>
          
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#doctors">Doctors</a>
            <a href="#blog">Customers</a>
            <a href="#pages">Pages</a>
            <a href="#book-now" className="btn-primary nav-btn">Find Schedule</a>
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
