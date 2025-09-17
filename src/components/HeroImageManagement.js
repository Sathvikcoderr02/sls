import React, { useState, useEffect } from 'react';
import { API_ENDPOINTS } from '../config/api';
import './HeroImageManagement.css';

const HeroImageManagement = () => {
  const [heroImages, setHeroImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    page: 'contact',
    image: null
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchHeroImages();
  }, []);

  const fetchHeroImages = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_ENDPOINTS.HERO_IMAGE.GET_ALL, {
        credentials: 'include'
      });
      const data = await response.json();
      
      if (data.success) {
        setHeroImages(data.data);
      }
    } catch (error) {
      console.error('Error fetching hero images:', error);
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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.image && !editingId) {
      alert('Please select an image');
      return;
    }

    try {
      setIsUploading(true);
      
      if (editingId) {
        // Update existing hero image
        const response = await fetch(`${API_ENDPOINTS.HERO_IMAGE.UPDATE(editingId)}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            title: formData.title,
            description: formData.description,
            isActive: true
          })
        });

        const data = await response.json();
        if (data.success) {
          alert('Hero image updated successfully!');
          fetchHeroImages();
          resetForm();
        } else {
          alert('Error updating hero image: ' + data.message);
        }
      } else {
        // Upload new hero image
        const uploadFormData = new FormData();
        uploadFormData.append('image', formData.image);
        uploadFormData.append('title', formData.title);
        uploadFormData.append('description', formData.description);
        uploadFormData.append('page', formData.page);

        const response = await fetch(API_ENDPOINTS.HERO_IMAGE.UPLOAD, {
          method: 'POST',
          credentials: 'include',
          body: uploadFormData
        });

        const data = await response.json();
        if (data.success) {
          alert('Hero image uploaded successfully!');
          fetchHeroImages();
          resetForm();
        } else {
          alert('Error uploading hero image: ' + data.message);
        }
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleEdit = (heroImage) => {
    setFormData({
      title: heroImage.title,
      description: heroImage.description,
      page: heroImage.page,
      image: null
    });
    setEditingId(heroImage._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this hero image?')) {
      try {
        const response = await fetch(API_ENDPOINTS.HERO_IMAGE.DELETE(id), {
          method: 'DELETE',
          credentials: 'include'
        });

        const data = await response.json();
        if (data.success) {
          alert('Hero image deleted successfully!');
          fetchHeroImages();
        } else {
          alert('Error deleting hero image: ' + data.message);
        }
      } catch (error) {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      page: 'contact',
      image: null
    });
    setEditingId(null);
  };

  return (
    <div className="hero-image-management">
      <h2>Hero Image Management</h2>
      
      {/* Upload Form */}
      <div className="hero-form-section">
        <h3>{editingId ? 'Edit Hero Image' : 'Upload New Hero Image'}</h3>
        <form onSubmit={handleSubmit} className="hero-form">
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter hero image title"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Description (Optional)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter hero image description (optional)"
              rows="3"
            />
          </div>
          
          <div className="form-group">
            <label>Page</label>
            <select
              name="page"
              value={formData.page}
              onChange={handleInputChange}
              required
            >
              <option value="contact">Contact Page</option>
              <option value="about">About Page</option>
              <option value="home">Home Page</option>
            </select>
          </div>
          
          {!editingId && (
            <div className="form-group">
              <label>Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                required
              />
            </div>
          )}
          
          <div className="form-actions">
            <button 
              type="submit" 
              className="submit-btn"
              disabled={isUploading}
            >
              {isUploading ? 'Processing...' : (editingId ? 'Update' : 'Upload')}
            </button>
            {editingId && (
              <button 
                type="button" 
                onClick={resetForm}
                className="cancel-btn"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Hero Images List */}
      <div className="hero-images-section">
        <h3>Current Hero Images</h3>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="hero-images-grid">
            {heroImages.map(heroImage => (
              <div key={heroImage._id} className="hero-image-card">
                <div className="hero-image-preview">
                  <img 
                    src={heroImage.imageUrl} 
                    alt={heroImage.title}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  {heroImage.isActive && (
                    <div className="active-badge">Active</div>
                  )}
                </div>
                <div className="hero-image-info">
                  <h4>{heroImage.title}</h4>
                  <p>{heroImage.description}</p>
                  <div className="hero-image-meta">
                    <span className="page-badge">{heroImage.page}</span>
                    <span className="date">
                      {new Date(heroImage.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="hero-image-actions">
                  <button
                    onClick={() => handleEdit(heroImage)}
                    className="edit-btn"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(heroImage._id)}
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

export default HeroImageManagement;
