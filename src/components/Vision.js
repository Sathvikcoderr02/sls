import React from 'react';
import Header from './Header';
import './Vision.css';

const Vision = () => {
  return (
    <div className="vision-page">
      <Header />
      
      <div className="vision-container">
        <div className="vision-content">
          <div className="vision-left">
            <img 
              src="/assets/aboutImage.jpg" 
              alt="Vision" 
              className="vision-image"
            />
          </div>
          
          <div className="vision-right">
            <div className="vision-section">
              <h2>Vision</h2>
              <p>
                A healthy competitive atmosphere among the academic programs and the faculty resulted in excellence in teaching and research. It is this spirit and the personal goals of the faculty of the school lead to attract funds from national and international funding agencies. The School of Life Sciences received funding from every major research initiative in India. The faculty members have been very successful in attaining the financial support to achieve specific objectives through clearly established programs of DBT, DST, UGC and CSIR as well as biotech/ pharmaceutical industries.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vision;

