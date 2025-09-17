import React, { useState, useEffect } from 'react';
import Header from './Header';
import './ContactPage.css';
import { FaHome, FaPhone, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { API_ENDPOINTS } from '../config/api';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [heroImage, setHeroImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHeroImage();
  }, []);

  const fetchHeroImage = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.HERO_IMAGE.GET('contact'));
      const data = await response.json();
      
      if (data.success) {
        setHeroImage(data.data);
      }
    } catch (error) {
      console.error('Error fetching hero image:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      <Header />
      
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>{heroImage?.title || 'Contact Us'}</h1>
          {heroImage?.description && (
            <p>{heroImage.description}</p>
          )}
          {!heroImage?.description && !heroImage && (
            <p>Get in touch with the School of Life Sciences</p>
          )}
        </div>
        <div className="hero-image">
          {loading ? (
            <div className="hero-loading">
              <span>Loading...</span>
            </div>
          ) : heroImage ? (
            <img 
              src={heroImage.imageUrl} 
              alt={heroImage.title}
              className="hero-img"
            />
          ) : (
            <div className="hero-placeholder">
              <span>No hero image uploaded</span>
            </div>
          )}
        </div>
      </div>

      <div className="contact-container">
        {/* Map Section - Full Width Above */}
        <div className="map-section-full">
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.123456789!2d78.3456789!3d17.4567890!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb8c8c8c8c8c8c%3A0x1234567890abcdef!2sSchool%20of%20Life%20Sciences%2C%20University%20of%20Hyderabad!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="School of Life Sciences, University of Hyderabad Location"
            ></iframe>
            <div className="map-footer">
              <a href="https://support.google.com/maps/answer/144349" className="map-link" target="_blank" rel="noopener noreferrer">Keyboard shortcuts</a>
              <a href="https://www.google.com/maps" className="map-link" target="_blank" rel="noopener noreferrer">Map data ©2025</a>
              <a href="https://policies.google.com/terms" className="map-link" target="_blank" rel="noopener noreferrer">Terms</a>
              <a href="https://support.google.com/maps/answer/144349" className="map-link" target="_blank" rel="noopener noreferrer">Report a map error</a>
            </div>
          </div>
        </div>

        {/* Contact Details and Form - Side by Side Below Map */}
        <div className="contact-content">
          {/* Contact Details - Left Side */}
          <div className="contact-details-section">
            <div className="map-info-card">
              <h2>School of Life Sciences</h2>
              <div className="location-info">
                <div className="address">
                  <FaHome className="icon" />
                  <div>
                    <strong>School of Life Sciences</strong><br />
                    University of Hyderabad<br />
                    <span className="address-detail">South Campus, Central University, Gachibowli, Hyderabad, Telangana 500046</span>
                  </div>
                </div>
                <div className="phone">
                  <FaPhone className="icon" />
                  <div>
                    <strong>(040) 2313-4600</strong><br />
                    <span className="hours">Monday to Saturday 10 AM to 6 PM</span>
                  </div>
                </div>
                <div className="email">
                  <FaEnvelope className="icon" />
                  <div>
                    <strong>deansl@uohyd.ac.in</strong><br />
                    <span className="subtitle">Email us your query</span>
                  </div>
                </div>
                <button className="directions-btn">
                  <span>Directions</span>
                  <FaArrowRight className="arrow" />
                </button>
              </div>
            </div>
          </div>

          {/* Contact Form Section - Right Side */}
          <div className="form-section">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email address"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Enter your subject"
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Message"
                  rows="5"
                  required
                ></textarea>
              </div>
              <button type="submit" className="send-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Social Media Footer */}
      <div className="social-footer">
        <div className="container">
          <h3>Follow Us on Social Media</h3>
          <div className="social-links">
            <a href="https://facebook.com" className="social-link facebook" target="_blank" rel="noopener noreferrer">
              <span>f</span>
            </a>
            <a href="https://linkedin.com" className="social-link linkedin" target="_blank" rel="noopener noreferrer">
              <span>in</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
