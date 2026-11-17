import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight } from 'lucide-react';
import './Results.css';

const Results = () => {
  const base = import.meta.env.BASE_URL;
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e) => {
    setSliderPosition(e.target.value);
  };

  return (
    <section id="results" className="results-section section-padding">
      <div className="container">
        <div className="section-header text-center fade-in">
          <h2 className="section-title">
            <span className="text-primary">WE GET YOU THE</span> BEST POSSIBLE RESULTS
          </h2>
        </div>

        <div className="comparison-container fade-in">
          <div className="comparison-slider">
            <div 
              className="comparison-before" 
              style={{ width: `${sliderPosition}%` }}
            >
              <img src={`${base}Gemini_Generated_Image_2sr6y12sr6y12sr6.png`} alt="Teeth Before" className="comparison-img before-img" />
            </div>
            <div className="comparison-after">
              <img src={`${base}teeth.png`} alt="Teeth After" className="comparison-img after-img" />
            </div>

            <input 
              type="range" 
              min="0" 
              max="100" 
              value={sliderPosition} 
              onChange={handleSliderChange}
              className="comparison-range"
            />
            
            <div 
              className="comparison-handle" 
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="handle-line"></div>
              <div className="handle-button">
                <ArrowLeftRight size={16} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-strip">
        <div className="container stats-container fade-in">
          <div className="stat-item">
            <h3 className="stat-number">8X</h3>
            <p className="stat-label">BRIGHTER SMILE</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number">1.5K</h3>
            <p className="stat-label">HAPPY CLIENTS</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number">30MIN</h3>
            <p className="stat-label">TOTAL VISIT TIME</p>
          </div>
        </div>
        <div className="text-center button-container">
          <Link to={{ pathname: '/', hash: '#book-now' }} className="btn-outline white-btn">Book Appointment</Link>
        </div>
      </div>
    </section>
  );
};

export default Results;
