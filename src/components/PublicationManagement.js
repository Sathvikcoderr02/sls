import React, { useState, useEffect } from 'react';
import { API_ENDPOINTS } from '../config/api';
import './PublicationManagement.css';

const PublicationManagement = () => {
  const [faculty, setFaculty] = useState([]);
  const [publications, setPublications] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedFacultyId, setSelectedFacultyId] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    authors: '',
    journal: '',
    year: new Date().getFullYear(),
    abstract: '',
    doi: '',
    link: '',
    volume: '',
    issue: '',
    pages: ''
  });

  // Load faculty and publications data
  useEffect(() => {
    fetchFaculty();
    fetchPublications();
  }, []);

  const fetchFaculty = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.FACULTY.GET_ALL);
      if (response.ok) {
        const facultyData = await response.json();
        setFaculty(facultyData);
      }
    } catch (error) {
      console.error('Error fetching faculty:', error);
    }
  };

  const fetchPublications = async () => {
    try {
      const response = await fetch(`${API_ENDPOINTS.FACULTY.GET_ALL}/publications`);
      if (response.ok) {
        const publicationsData = await response.json();
        setPublications(publicationsData);
      }
    } catch (error) {
      console.error('Error fetching publications:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedFacultyId) {
      alert('Please select a faculty member');
      return;
    }

    try {
      if (editingId) {
        // Update existing publication
        const response = await fetch(`${API_ENDPOINTS.FACULTY.GET_ALL}/${selectedFacultyId}/publications/${editingId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
          credentials: 'include'
        });
        
        if (response.ok) {
          await fetchPublications();
          setEditingId(null);
        } else {
          throw new Error('Failed to update publication');
        }
      } else {
        // Add new publication
        const response = await fetch(`${API_ENDPOINTS.FACULTY.GET_ALL}/${selectedFacultyId}/publications`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
          credentials: 'include'
        });
        
        if (response.ok) {
          await fetchPublications();
        } else {
          throw new Error('Failed to add publication');
        }
      }
      
      // Reset form
      setFormData({
        title: '',
        authors: '',
        journal: '',
        year: new Date().getFullYear(),
        abstract: '',
        doi: '',
        link: '',
        volume: '',
        issue: '',
        pages: ''
      });
      setSelectedFacultyId('');
      setIsAdding(false);
      
    } catch (error) {
      console.error('Error saving publication:', error);
      alert('Error saving publication. Please try again.');
    }
  };

  const handleEdit = (publication) => {
    // Find the faculty member for this publication
    const facultyMember = faculty.find(f => f._id === publication.facultyId);
    if (facultyMember) {
      setSelectedFacultyId(publication.facultyId);
      setFormData({
        title: publication.title,
        authors: publication.authors,
        journal: publication.journal,
        year: publication.year,
        abstract: publication.abstract || '',
        doi: publication.doi || '',
        link: publication.link || '',
        volume: publication.volume || '',
        issue: publication.issue || '',
        pages: publication.pages || ''
      });
      setEditingId(publication._id);
      setIsAdding(true);
    }
  };

  const handleDelete = async (facultyId, publicationId) => {
    if (window.confirm('Are you sure you want to delete this publication?')) {
      try {
        const response = await fetch(`${API_ENDPOINTS.FACULTY.GET_ALL}/${facultyId}/publications/${publicationId}`, {
          method: 'DELETE',
          credentials: 'include'
        });
        
        if (response.ok) {
          await fetchPublications();
        } else {
          throw new Error('Failed to delete publication');
        }
      } catch (error) {
        console.error('Error deleting publication:', error);
        alert('Error deleting publication. Please try again.');
      }
    }
  };

  const cancelForm = () => {
    setIsAdding(false);
    setEditingId(null);
    setSelectedFacultyId('');
    setFormData({
      title: '',
      authors: '',
      journal: '',
      year: new Date().getFullYear(),
      abstract: '',
      doi: '',
      link: '',
      volume: '',
      issue: '',
      pages: ''
    });
  };

  return (
    <div className="publication-management">
      <div className="publication-header">
        <h2>Publications Management</h2>
        <button 
          className="add-publication-btn"
          onClick={() => setIsAdding(true)}
        >
          Add New Publication
        </button>
      </div>

      {/* Add/Edit Form */}
      {isAdding && (
        <div className="publication-form-container">
          <div className="publication-form">
            <h3>{editingId ? 'Edit Publication' : 'Add New Publication'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Faculty Member *</label>
                <select
                  name="facultyId"
                  value={selectedFacultyId}
                  onChange={(e) => setSelectedFacultyId(e.target.value)}
                  required
                  disabled={editingId} // Don't allow changing faculty when editing
                >
                  <option value="">Select Faculty Member</option>
                  {faculty.map(member => (
                    <option key={member._id} value={member._id}>
                      {member.name} - {member.department}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Publication Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Year *</label>
                  <input
                    type="number"
                    name="year"
                    value={formData.year}
                    onChange={handleInputChange}
                    min="1900"
                    max={new Date().getFullYear() + 1}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Authors *</label>
                <input
                  type="text"
                  name="authors"
                  value={formData.authors}
                  onChange={handleInputChange}
                  placeholder="e.g., John Doe, Jane Smith"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Journal *</label>
                  <input
                    type="text"
                    name="journal"
                    value={formData.journal}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Volume</label>
                  <input
                    type="text"
                    name="volume"
                    value={formData.volume}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Issue</label>
                  <input
                    type="text"
                    name="issue"
                    value={formData.issue}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Pages</label>
                  <input
                    type="text"
                    name="pages"
                    value={formData.pages}
                    onChange={handleInputChange}
                    placeholder="e.g., 123-145"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>DOI</label>
                  <input
                    type="text"
                    name="doi"
                    value={formData.doi}
                    onChange={handleInputChange}
                    placeholder="e.g., 10.1000/182"
                  />
                </div>
                <div className="form-group">
                  <label>External Link</label>
                  <input
                    type="url"
                    name="link"
                    value={formData.link}
                    onChange={handleInputChange}
                    placeholder="https://example.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Abstract</label>
                <textarea
                  name="abstract"
                  value={formData.abstract}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Enter publication abstract..."
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn">
                  {editingId ? 'Update' : 'Add'} Publication
                </button>
                <button type="button" onClick={cancelForm} className="cancel-btn">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Publications List */}
      <div className="publications-list">
        <h3>All Publications ({publications.length})</h3>
        {publications.length === 0 ? (
          <div className="no-publications">
            <p>No publications found. Add some publications to get started.</p>
          </div>
        ) : (
          <div className="publications-grid">
            {publications.map((publication, index) => (
              <div key={publication._id || index} className="publication-card">
                <div className="publication-header">
                  <h4>{publication.title}</h4>
                  <span className="publication-year">{publication.year}</span>
                </div>
                <div className="publication-details">
                  <p><strong>Authors:</strong> {publication.authors}</p>
                  <p><strong>Journal:</strong> {publication.journal}</p>
                  <p><strong>Faculty:</strong> {publication.facultyName} ({publication.facultyDepartment})</p>
                  {publication.volume && <p><strong>Volume:</strong> {publication.volume}</p>}
                  {publication.issue && <p><strong>Issue:</strong> {publication.issue}</p>}
                  {publication.pages && <p><strong>Pages:</strong> {publication.pages}</p>}
                  {publication.doi && (
                    <p><strong>DOI:</strong> 
                      <a href={`https://doi.org/${publication.doi}`} target="_blank" rel="noopener noreferrer">
                        {publication.doi}
                      </a>
                    </p>
                  )}
                  {publication.link && (
                    <p><strong>Link:</strong> 
                      <a href={publication.link} target="_blank" rel="noopener noreferrer">
                        View Publication
                      </a>
                    </p>
                  )}
                  {publication.abstract && (
                    <div className="publication-abstract">
                      <strong>Abstract:</strong>
                      <p>{publication.abstract}</p>
                    </div>
                  )}
                </div>
                <div className="publication-actions">
                  <button 
                    onClick={() => handleEdit(publication)}
                    className="edit-btn"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(publication.facultyId, publication._id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PublicationManagement;
