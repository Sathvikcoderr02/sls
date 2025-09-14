import React, { useState, useEffect } from 'react';
import Header from './Header';
import './FacultyPage.css';

const FacultyPage = () => {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      // Fetch from the API endpoint
      const response = await fetch('http://localhost:5000/api/faculty');
      if (response.ok) {
        const facultyData = await response.json();
        console.log('Faculty data:', facultyData);
        setFaculty(facultyData);
      } else {
        throw new Error('Failed to fetch faculty data');
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching faculty:', error);
      setError('Failed to load faculty information');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="faculty-page">
          <div className="faculty-header">
            <h1>Our Faculty</h1>
            <p>Meet the distinguished members of our academic community</p>
          </div>
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading faculty information...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div className="faculty-page">
          <div className="faculty-header">
            <h1>Our Faculty</h1>
            <p>Meet the distinguished members of our academic community</p>
          </div>
          <div className="error-container">
            <p>{error}</p>
            <button onClick={fetchFaculty} className="retry-btn">
              Try Again
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="faculty-page">
        <div className="faculty-header">
          <h1>Our Faculty</h1>
          <p>Meet the distinguished members of our academic community</p>
        </div>

        {faculty.length === 0 ? (
          <div className="no-faculty">
            <h3>Faculty Information Coming Soon</h3>
            <p>We are currently updating our faculty directory. Please check back later.</p>
          </div>
        ) : (
          <div className="faculty-grid">
            {faculty.map(member => (
              <div key={member.id} className="faculty-card">
                <div className="faculty-photo">
                  <img 
                    src={`${member.photo || '/assets/default-avatar.jpg'}?v=${Date.now()}`} 
                    alt={member.name}
                    onError={(e) => {
                      e.target.src = '/assets/default-avatar.jpg';
                    }}
                  />
                </div>
                <div className="faculty-info">
                  <h3>{member.name}</h3>
                  <p className="designation">{member.designation}</p>
                  <p className="department">{member.department}</p>
                  {member.email && (
                    <p className="email">
                      <a href={`mailto:${member.email}`}>{member.email}</a>
                    </p>
                  )}
                  {member.phone && (
                    <p className="phone">{member.phone}</p>
                  )}
                  {member.bio && (
                    <p className="bio">{member.bio}</p>
                  )}
                  {member.research && (
                    <div className="research">
                      <h4>Research Interests</h4>
                      <p>{member.research}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default FacultyPage;
