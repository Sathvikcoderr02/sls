import React from 'react';
import Header from './Header';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <Header />
      
      <div className="about-container">
        <div className="about-content">
          <div className="about-left">
            <h1>About Department of Systems and Computational Biology</h1>
            
            <div className="about-text">
              <p>
                The Department of Systems and Computational Biology (DoSCB), formerly Virtual Centre for Systems Biology, is the fifth department in the School of Life Sciences.
              </p>
              
              <p>
                It was established as per statute 17(5)(a)&(b) of the University of Hyderabad, based on a resolution passed by its Executive Council on 30th September 2018.
              </p>
              
              <p>
                Faculty members are involved in teaching Genomics, Computational Biology, Mathematics & Statistics, and Systems Biology courses to:
              </p>
              
              <ul className="course-list">
                <li>IntMSc (Syst Biol)</li>
                <li>MSc (Biotechnology)</li>
                <li>MTech (Bioinformatics)</li>
              </ul>
              
              <p>
                Sister departments in the School of Life Sciences and other science schools contribute courses in:
              </p>
              
              <ul className="course-list">
                <li>Core Biology</li>
                <li>Computational Neurobiology</li>
                <li>Statistical Physics</li>
                <li>Machine Learning & Data Analytics</li>
              </ul>
            </div>
          </div>
          
          <div className="about-right">
            <img 
              src="/assets/aboutImage.jpg" 
              alt="About Department" 
              className="about-image"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
