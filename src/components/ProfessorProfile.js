import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from './Header';
import { API_ENDPOINTS } from '../config/api';
import { useAuth } from '../contexts/AuthContext';
import './ProfessorProfile.css';

const ProfessorProfile = () => {
  const { id, name } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [professor, setProfessor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPublication, setNewPublication] = useState({
    title: '',
    authors: '',
    journal: '',
    year: new Date().getFullYear(),
    abstract: '',
    doi: '',
    volume: '',
    issue: '',
    pages: ''
  });

  useEffect(() => {
    fetchProfessor();
  }, [id]);

  useEffect(() => {
    // Update URL with professor name when professor data is loaded
    if (professor && !name) {
      const urlName = professor.name.toLowerCase().replace(/\s+/g, '-');
      navigate(`/professor/${id}/${urlName}`, { replace: true });
    }
  }, [professor, id, name, navigate]);

  const fetchProfessor = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_ENDPOINTS.FACULTY.GET_ALL}/${id}`);
      if (!response.ok) {
        throw new Error('Professor not found');
      }
      const data = await response.json();
      setProfessor(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const handleAddPublication = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_ENDPOINTS.FACULTY.GET_ALL}/${id}/publications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        },
        body: JSON.stringify(newPublication)
      });

      if (!response.ok) {
        throw new Error('Failed to add publication');
      }

      const updatedProfessor = await response.json();
      setProfessor(updatedProfessor);
      setNewPublication({
        title: '',
        authors: '',
        journal: '',
        year: new Date().getFullYear(),
        abstract: '',
        doi: '',
        volume: '',
        issue: '',
        pages: ''
      });
      setShowAddForm(false);
    } catch (err) {
      console.error('Error adding publication:', err);
      alert('Failed to add publication. Please try again.');
    }
  };

  const handleDeletePublication = async (publicationId) => {
    if (!window.confirm('Are you sure you want to delete this publication?')) {
      return;
    }

    try {
      const response = await fetch(`${API_ENDPOINTS.FACULTY.GET_ALL}/${id}/publications/${publicationId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete publication');
      }

      // Refresh professor data
      fetchProfessor();
    } catch (err) {
      console.error('Error deleting publication:', err);
      alert('Failed to delete publication. Please try again.');
    }
  };

  const isOwnProfile = user && professor && user.email === professor.email;

  if (loading) {
    return (
      <div className="professor-profile-page">
        <Header />
        <div className="loading">Loading professor profile...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="professor-profile-page">
        <Header />
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="professor-profile-page">
      <Header />
      
      <div className="professor-container">
        <div className="professor-header">
          <div className="professor-photo">
            {professor.photo ? (
              <img src={professor.photo} alt={professor.name} />
            ) : (
              <div className="placeholder-photo">
                <span>{professor.name.charAt(0)}</span>
              </div>
            )}
          </div>
          <div className="professor-info">
            <h1>{professor.name}</h1>
            <h2>{professor.designation}</h2>
            <p className="department">{professor.department}</p>
            <div className="contact-info">
              <p><strong>Email:</strong> {professor.email}</p>
              {professor.phone && <p><strong>Phone:</strong> {professor.phone}</p>}
            </div>
          </div>
        </div>

        <div className="professor-content">
          {professor.bio && (
            <div className="section">
              <h3>Biography</h3>
              <p>{professor.bio}</p>
            </div>
          )}

          {professor.research && (
            <div className="section">
              <h3>Research Interests</h3>
              <p>{professor.research}</p>
            </div>
          )}

          <div className="section" id="publications">
            <div className="section-header">
              <h3>Publications ({professor.publications.length})</h3>
              {isOwnProfile && (
                <button 
                  className="add-publication-btn"
                  onClick={() => setShowAddForm(!showAddForm)}
                >
                  {showAddForm ? 'Cancel' : 'Add Publication'}
                </button>
              )}
            </div>

            {showAddForm && isOwnProfile && (
              <div className="add-publication-form">
                <h4>Add New Publication</h4>
                <form onSubmit={handleAddPublication}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Title *</label>
                      <input
                        type="text"
                        value={newPublication.title}
                        onChange={(e) => setNewPublication({...newPublication, title: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Year *</label>
                      <input
                        type="number"
                        value={newPublication.year}
                        onChange={(e) => setNewPublication({...newPublication, year: parseInt(e.target.value)})}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Authors *</label>
                      <input
                        type="text"
                        value={newPublication.authors}
                        onChange={(e) => setNewPublication({...newPublication, authors: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Journal *</label>
                      <input
                        type="text"
                        value={newPublication.journal}
                        onChange={(e) => setNewPublication({...newPublication, journal: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Volume</label>
                      <input
                        type="text"
                        value={newPublication.volume}
                        onChange={(e) => setNewPublication({...newPublication, volume: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label>Issue</label>
                      <input
                        type="text"
                        value={newPublication.issue}
                        onChange={(e) => setNewPublication({...newPublication, issue: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label>Pages</label>
                      <input
                        type="text"
                        value={newPublication.pages}
                        onChange={(e) => setNewPublication({...newPublication, pages: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>DOI</label>
                    <input
                      type="text"
                      value={newPublication.doi}
                      onChange={(e) => setNewPublication({...newPublication, doi: e.target.value})}
                      placeholder="e.g., 10.1038/s41477-024-01234-5"
                    />
                  </div>

                  <div className="form-group">
                    <label>Abstract</label>
                    <textarea
                      value={newPublication.abstract}
                      onChange={(e) => setNewPublication({...newPublication, abstract: e.target.value})}
                      rows="4"
                    />
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="submit-btn">Add Publication</button>
                    <button type="button" className="cancel-btn" onClick={() => setShowAddForm(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            )}

            <div className="publications-list">
              {professor.publications.length === 0 ? (
                <p className="no-publications">No publications available.</p>
              ) : (
                professor.publications.map((publication, index) => (
                  <div key={publication._id || index} className="publication-item">
                    <div className="publication-header">
                      <h4>{publication.title}</h4>
                      <span className="publication-year">{publication.year}</span>
                    </div>
                    <div className="publication-details">
                      <p><strong>Authors:</strong> {publication.authors}</p>
                      <p><strong>Journal:</strong> {publication.journal}</p>
                      {publication.volume && <p><strong>Volume:</strong> {publication.volume}</p>}
                      {publication.issue && <p><strong>Issue:</strong> {publication.issue}</p>}
                      {publication.pages && <p><strong>Pages:</strong> {publication.pages}</p>}
                      {publication.abstract && (
                        <p><strong>Abstract:</strong> {publication.abstract}</p>
                      )}
                    </div>
                    <div className="publication-links">
                      {publication.doi && (
                        <a href={`https://doi.org/${publication.doi}`} target="_blank" rel="noopener noreferrer" className="publication-link">
                          DOI: {publication.doi}
                        </a>
                      )}
                    </div>
                    {isOwnProfile && (
                      <button 
                        className="delete-publication-btn"
                        onClick={() => handleDeletePublication(publication._id)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessorProfile;
