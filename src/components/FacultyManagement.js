import React, { useState, useEffect } from 'react';
import './FacultyManagement.css';

const FacultyManagement = () => {
  const [faculty, setFaculty] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    department: '',
    email: '',
    phone: '',
    bio: '',
    research: '',
    personalWebpage: '',
    photo: null
  });

  // Load faculty data from API
  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/faculty');
      if (response.ok) {
        const facultyData = await response.json();
        setFaculty(facultyData);
      }
    } catch (error) {
      console.error('Error fetching faculty:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      let photoUrl = '/assets/default-avatar.jpg';
      
      // Upload photo to Cloudinary if provided
      if (formData.photo) {
        const uploadFormData = new FormData();
        uploadFormData.append('photo', formData.photo);
        
        const uploadResponse = await fetch('http://localhost:5000/api/upload/faculty-photo', {
          method: 'POST',
          body: uploadFormData,
          credentials: 'include'
        });
        
        if (uploadResponse.ok) {
          const uploadData = await uploadResponse.json();
          photoUrl = uploadData.imageUrl;
        } else {
          console.error('Photo upload failed');
        }
      }
      
      if (editingId) {
        // Update existing faculty via API
        const updateData = {
          name: formData.name,
          designation: formData.designation,
          department: formData.department,
          email: formData.email,
          phone: formData.phone,
          bio: formData.bio,
          research: formData.research,
          photo: photoUrl,
          publicId: formData.publicId || null,
          personalWebpage: formData.personalWebpage || ''
        };
        
        const response = await fetch(`http://localhost:5000/api/faculty/${editingId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updateData),
          credentials: 'include'
        });
        
        if (response.ok) {
          await fetchFaculty(); // Refresh the list
          setEditingId(null);
        } else {
          const errorData = await response.json();
          console.error('Update error:', errorData);
          throw new Error('Failed to update faculty member');
        }
      } else {
        // Add new faculty via API
        const newFacultyData = {
          name: formData.name,
          designation: formData.designation,
          department: formData.department,
          email: formData.email,
          phone: formData.phone,
          bio: formData.bio,
          research: formData.research,
          photo: photoUrl,
          publicId: formData.publicId || null,
          personalWebpage: formData.personalWebpage || ''
        };
        
        const response = await fetch('http://localhost:5000/api/faculty', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newFacultyData),
          credentials: 'include'
        });
        
        if (response.ok) {
          await fetchFaculty(); // Refresh the list
        } else {
          const errorData = await response.json();
          console.error('Add error:', errorData);
          throw new Error('Failed to add faculty member');
        }
      }
      
      // Reset form
      setFormData({
        name: '',
        designation: '',
        department: '',
        email: '',
        phone: '',
        bio: '',
        research: '',
        personalWebpage: '',
        photo: null
      });
      setIsAdding(false);
      
    } catch (error) {
      console.error('Error saving faculty:', error);
      alert('Error saving faculty member. Please try again.');
    }
  };

  const handleEdit = (facultyMember) => {
    setFormData(facultyMember);
    setEditingId(facultyMember._id);
    setIsAdding(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this faculty member?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/faculty/${id}`, {
          method: 'DELETE',
          credentials: 'include'
        });
        
        if (response.ok) {
          await fetchFaculty(); // Refresh the list
        } else {
          throw new Error('Failed to delete faculty member');
        }
      } catch (error) {
        console.error('Error deleting faculty:', error);
        alert('Error deleting faculty member. Please try again.');
      }
    }
  };

  const cancelForm = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      name: '',
      designation: '',
      department: '',
      email: '',
      phone: '',
      bio: '',
      research: '',
      personalWebpage: '',
      photo: null
    });
  };

  return (
    <div className="faculty-management">
      <div className="faculty-header">
        <h2>Faculty Management</h2>
        <button 
          className="add-faculty-btn"
          onClick={() => setIsAdding(true)}
        >
          Add New Faculty
        </button>
      </div>

      {/* Add/Edit Form */}
      {isAdding && (
        <div className="faculty-form-container">
          <div className="faculty-form">
            <h3>{editingId ? 'Edit Faculty Member' : 'Add New Faculty Member'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Designation *</label>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Department *</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Photo</label>
                  <input
                    type="file"
                    name="photo"
                    accept="image/*"
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label>Research Interests</label>
                <textarea
                  name="research"
                  value={formData.research}
                  onChange={handleInputChange}
                  rows="2"
                />
              </div>

              <div className="form-group">
                <label>Personal Webpage</label>
                <input
                  type="url"
                  name="personalWebpage"
                  value={formData.personalWebpage}
                  onChange={handleInputChange}
                  placeholder="https://example.com"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn">
                  {editingId ? 'Update' : 'Add'} Faculty
                </button>
                <button type="button" onClick={cancelForm} className="cancel-btn">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Faculty List */}
      <div className="faculty-list">
        {faculty.map(member => (
          <div key={member._id} className="faculty-card">
            <div className="faculty-photo">
              <img 
                src={member.photo || '/assets/default-avatar.jpg'} 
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
              <p className="email">{member.email}</p>
              {member.phone && <p className="phone">{member.phone}</p>}
              {member.bio && <p className="bio">{member.bio}</p>}
              {member.research && <p className="research">{member.research}</p>}
            </div>
            <div className="faculty-actions">
              <button 
                onClick={() => handleEdit(member)}
                className="edit-btn"
              >
                Edit
              </button>
              <button 
                onClick={() => handleDelete(member._id)}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FacultyManagement;
