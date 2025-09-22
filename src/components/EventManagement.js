import React, { useState, useEffect } from 'react';
import './EventManagement.css';

const EventManagement = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    eventDate: '',
    driveLink: '',
    isActive: true
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      console.log('Fetching events from:', 'http://localhost:5000/api/events/admin');
      const response = await fetch('http://localhost:5000/api/events/admin', {
        credentials: 'include'
      });
      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);
      
      if (data.success) {
        setEvents(data.data);
      } else {
        setError('Failed to fetch events');
      }
    } catch (error) {
      console.error('Error fetching events:', error);
      setError('Error loading events: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const validateDriveLink = (url) => {
    try {
      const urlObj = new URL(url);
      return urlObj.hostname.includes('drive.google.com');
    } catch (e) {
      return false;
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      eventDate: '',
      driveLink: '',
      isActive: true
    });
    setEditingEvent(null);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      if (!validateDriveLink(formData.driveLink)) {
        setError('Please provide a valid Google Drive link');
        setSubmitting(false);
        return;
      }

      const eventData = {
        title: formData.title,
        description: formData.description,
        eventDate: formData.eventDate,
        driveLink: formData.driveLink,
        isActive: formData.isActive
      };

      const url = editingEvent 
        ? `http://localhost:5000/api/events/${editingEvent._id}`
        : 'http://localhost:5000/api/events';
      
      const method = editingEvent ? 'PUT' : 'POST';

      console.log('Submitting event:', { url, method, eventData });

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventData),
        credentials: 'include'
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);

      if (data.success) {
        setSuccess(editingEvent ? 'Event updated successfully!' : 'Event created successfully!');
        fetchEvents();
        resetForm();
        setShowForm(false);
      } else {
        setError(data.message || 'Failed to save event');
      }
    } catch (error) {
      console.error('Error saving event:', error);
      setError('Error saving event: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description || '',
      eventDate: event.eventDate ? new Date(event.eventDate).toISOString().split('T')[0] : '',
      driveLink: event.driveLink || '',
      isActive: event.isActive
    });
    setShowForm(true);
    setError('');
    setSuccess('');
  };

  const handleDelete = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/events/${eventId}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Event deleted successfully!');
        fetchEvents();
      } else {
        setError(data.message || 'Failed to delete event');
      }
    } catch (error) {
      console.error('Error deleting event:', error);
      setError('Error deleting event');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="event-management">
        <div className="loading-container">
          <div className="loading-spinner">Loading events...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="event-management">
      <div className="event-management-header">
        <h2>Event Management</h2>
        <button 
          className="add-event-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          Add New Event
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {success && (
        <div className="success-message">
          {success}
        </div>
      )}

      {showForm && (
        <div className="event-form-container">
          <div className="event-form">
            <h3>{editingEvent ? 'Edit Event' : 'Add New Event'}</h3>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="title">Event Title *</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter event title"
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter event description"
                  rows="4"
                />
              </div>

              <div className="form-group">
                <label htmlFor="eventDate">Event Date</label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                  />
                  Active (visible to public)
                </label>
              </div>

              <div className="form-group">
                <label htmlFor="driveLink">Google Drive Link *</label>
                <input
                  type="url"
                  id="driveLink"
                  name="driveLink"
                  value={formData.driveLink}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="https://drive.google.com/..."
                  required
                />
                <small className="form-text text-muted">
                  Paste the Google Drive link to the event document
                </small>
              </div>

              <div className="form-actions">
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => {
                    setShowForm(false);
                    resetForm();
                  }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={submitting}
                >
                  {submitting ? 'Saving...' : (editingEvent ? 'Update Event' : 'Create Event')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="events-list">
        <h3>All Events ({events.length})</h3>
        
        {events.length === 0 ? (
          <div className="no-events">
            <p>No events found. Create your first event!</p>
          </div>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <div key={event._id} className={`event-card ${!event.isActive ? 'inactive' : ''}`}>
                <div className="event-card-header">
                  <h4>{event.title}</h4>
                  <div className="event-status">
                    {event.isActive ? (
                      <span className="status-active">Active</span>
                    ) : (
                      <span className="status-inactive">Inactive</span>
                    )}
                  </div>
                </div>
                
                {event.description && (
                  <p className="event-description">{event.description}</p>
                )}
                
                <div className="event-meta">
                  <span className="event-date">
                    {formatDate(event.eventDate)}
                  </span>
                </div>
                
                <div className="event-actions">
                  <a 
                    href={event.driveLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="view-link"
                  >
                    View Document
                  </a>
                  <div className="action-buttons">
                    <button 
                      className="edit-btn"
                      onClick={() => handleEdit(event)}
                    >
                      Edit
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDelete(event._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventManagement;
