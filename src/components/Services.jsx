import React from 'react';
import { Play } from 'lucide-react';
import './Services.css';

const Services = () => {
  return (
    <section className="services-section">
      <div className="container">
        
        {/* Top Feature Block */}
        <div className="feature-intro text-center fade-in">
          <div className="feature-icon-top">
            <span role="img" aria-label="tooth">🦷</span>
          </div>
          <p className="feature-desc">
            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
          </p>
          <button className="read-more-pill mt-4">READ MORE</button>
        </div>

        {/* 4 Image Grid with varied shapes */}
        <div className="shape-grid fade-in">
          <div className="shape-item shape-circle">
            {/* Using hero as placeholder */}
            <img src="/4.jpg" alt="Care" />
          </div>
          <div className="shape-item shape-arch-bottom">
            <img src="/6.jpg" alt="Patient" />
          </div>
          <div className="shape-item shape-square-rounded">
            <img src="/unnamed2.jpg" alt="Implant" />
          </div>
          <div className="shape-item shape-arch-top overlay-item">
            <img src="/unnamed3.jpg" alt="Vision" />
            
          </div>
        </div>

        {/* Specialized Services List */}
        <div className="specialized-services fade-in">
          <div className="spec-header">
            <h4 className="spec-subtitle">OUR SERVICES</h4>
            <div className="spec-title-row">
              <h2 className="spec-title">Enjoy Specialized Dental<br/>Services</h2>
              <button className="read-more-pill shrink-btn">READ MORE</button>
            </div>
          </div>

          <div className="spec-content">
            <div className="spec-main-image-wrapper">
              <img src="/5.jpg" alt="Specialized Treatment" className="spec-main-img shape-arch-custom" />
            </div>
            
            <div className="spec-list-grid">
              <div className="spec-list-col">
                <p>Teeth Whiteningy</p>
                <p>Office Procedures</p>
                <p>Sinus/Skull Base Surgery</p>
                <p>Teeth Cleaning</p>
                <p className="active-link">Cavity Protection ↗</p>
              </div>
              <div className="spec-list-col">
                <p>Pediatric ENT</p>
                <p>Otolaryngology</p>
                <p>Otologic Surgery</p>
                <p>Teeth Whitening</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
