import React from 'react';
import { Clock, Calendar, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const clinicPhone = '+918741089138';

  return (
    <section id="home" className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h3 className="hero-subtitle fade-in">Krishna Dental CARE FOR</h3>
        <h1 className="hero-title fade-in">YOUR NEW<br /><span className="highlight">SMILE</span></h1>
      </div>

      <div className="hero-bottom-bar fade-in">
        <div className="info-box">
          <div className="info-text">
            <h3>Working Hours</h3>
            <p>Mon - Sat 9Am - 8Pm</p>
          </div>
          <div className="info-icon-wrapper">
            <Clock className="info-icon" />
          </div>
          <ArrowRight className="arrow-icon" size={16} />
        </div>

        <Link to={{ pathname: '/', hash: '#book-now' }} className="info-box booking-link">
          <div className="info-text">
            <h3>Book an Appointment</h3>
            <p>Schedule your visit</p>
          </div>
          <div className="info-icon-wrapper">
            <Calendar className="info-icon" />
          </div>
          <ArrowRight className="arrow-icon" size={16} />
        </Link>

        <a href={`tel:${clinicPhone}`} className="info-box primary-bg booking-link">
          <div className="info-text">
            <h3>Call the Clinic</h3>
            <p>Tap to call</p>
            <h4 className="phone-number">+91 87410 89138</h4>
          </div>
          <div className="info-icon-wrapper">
            <Phone className="info-icon primary-color" />
          </div>
          <ArrowRight className="arrow-icon" size={16} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
