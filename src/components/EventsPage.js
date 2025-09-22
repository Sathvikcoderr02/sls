import React, { useState, useEffect } from 'react';
import Header from './Header';
import './EventsPage.css';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      console.log('Fetching events from:', 'http://localhost:5000/api/events');
      const response = await fetch('http://localhost:5000/api/events');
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
      <div className="events-page">
        <Header />
        <div className="loading-container">
          <div className="loading-spinner">Loading events...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="events-page">
      <Header />
      
      <div className="events-container">
        <div className="events-header">
          <h1>Events</h1>
          <p>Stay updated with our latest events and announcements</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {events.length === 0 ? (
          <div className="no-events">
            <p>No events available at the moment.</p>
          </div>
        ) : (
          <div className="events-list">
            {events.map((event) => (
              <div key={event._id} className="event-item">
                <div className="event-content">
                  <div className="event-header">
                    <a 
                      href={event.driveLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="event-title"
                    >
                      {event.title}
                    </a>
                    <span className="event-date">{formatDate(event.eventDate)}</span>
                  </div>
                  {event.description && (
                    <p className="event-description">{event.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsPage;
