import React from 'react';
import { Play } from 'lucide-react';
import './Services.css';

const Services = () => {
  const base = import.meta.env.BASE_URL;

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
            <img src="https://images.pexels.com/photos/6502014/pexels-photo-6502014.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Care" />
          </div>
          <div className="shape-item shape-arch-bottom">
            <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Patient" />
          </div>
          <div className="shape-item shape-square-rounded">
            <img src="https://images.unsplash.com/photo-1667133295315-820bb6481730?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Implant" />
          </div>
          <div className="shape-item shape-arch-top overlay-item">
            <img src="https://images.pexels.com/photos/6520110/pexels-photo-6520110.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Vision" />
            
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
              <img src="https://images.unsplash.com/photo-1631051103633-24959376b92d?q=80&w=465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Specialized Treatment" className="spec-main-img shape-arch-custom" />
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
