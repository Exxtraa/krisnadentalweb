import React, { useState } from 'react';
import './Journey.css';

const journeySteps = [
  { id: '01', title: 'Consultation', text: 'We begin with a comprehensive evaluation of your oral health, discuss your goals, and answer any questions you may have about potential treatments.' },
  { id: '02', title: 'Diagnosis & Plan', text: 'Using advanced imaging and diagnostic tools, we create a personalized treatment plan tailored specifically to your unique dental needs.' },
  { id: '03', title: 'Treatment', text: 'Our experienced team performs your treatments with precision and care, ensuring your comfort throughout the entire process.' },
  { id: '04', title: 'Follow-Up Care', text: 'We provide detailed aftercare instructions and schedule follow-up visits to monitor your healing and maintain your beautiful results.' }
];

const Journey = () => {
  const base = import.meta.env.BASE_URL;
  const [activeStep, setActiveStep] = useState('01');

  return (
    <section className="journey-section">
      <div className="container">
        <h2 className="section-title text-dark">Your Treatment Journey</h2>
        
        <div className="journey-content-wrapper">
          <div className="journey-list fade-in">
            {journeySteps.map((step) => (
              <div 
                key={step.id} 
                className={`journey-item ${activeStep === step.id ? 'active' : ''}`}
                onClick={() => setActiveStep(step.id)}
              >
                <div className="journey-item-header">
                  <span className="step-number">{step.id}</span>
                  <h3 className="step-title">{step.title}</h3>
                </div>
                {activeStep === step.id && (
                  <div className="journey-item-body fade-in">
                    <p>{step.text}</p>
                    <button className="read-more-pill mt-3">Read More</button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="journey-image fade-in">
            <div className="image-circle-wrapper">
              <img src="logo1.jpg" alt="Doctor Consultation" className="circle-img" />
            </div>
            {/* The small floating thumbnails shown in target img could go here */}
            <div className="floating-thumbnails">
              <div className="thumb-item">
                <span className="thumb-index">1</span>
                <img src="https://images.pexels.com/photos/3845738/pexels-photo-3845738.jpeg?auto=compress&cs=tinysrgb&w=400" className="thumb thumb-1" alt="Step 1" />
              </div>
              <div className="thumb-item">
                <span className="thumb-index">2</span>
                <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="thumb thumb-2" alt="Step 2" />
              </div>
              <div className="thumb-item">
                <span className="thumb-index">3</span>
                <img src="https://images.pexels.com/photos/6812561/pexels-photo-6812561.jpeg?auto=compress&cs=tinysrgb&w=400" className="thumb thumb-3" alt="Step 3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
