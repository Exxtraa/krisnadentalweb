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
            <span>📍 123 Brooklyn, New York, 114115, US</span>
            <span>✉️ contact@dental362.com</span>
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
            <span style={{ color: scrolled ? '#000' : 'white' }}>DENTAL 362</span>
          </div>
          
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#doctors">Doctors</a>
            <a href="#blog">Blog</a>
            <a href="#pages">Pages</a>
            <button className="btn-primary nav-btn">Find Schedule</button>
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
