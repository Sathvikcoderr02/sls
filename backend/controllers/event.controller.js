                       import Event from "../models/event.model.js";

// Get all events
export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find({ isActive: true })
      .sort({ eventDate: -1 });
    
    res.status(200).json({
      success: true,
      data: events
    });
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching events',
      error: error.message
    });
  }
};

// Get all events (admin)
export const getAllEventsAdmin = async (req, res) => {
  try {
    const events = await Event.find()
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      data: events
    });
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching events',
      error: error.message
    });
  }
};

// Create new event
export const createEvent = async (req, res) => {
  try {
    const { title, description, eventDate, driveLink } = req.body;
    
    console.log('Creating event with data:', { title, description, eventDate, driveLink });
    
    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Event title is required'
      });
    }

    if (!driveLink) {
      return res.status(400).json({
        success: false,
        message: 'Google Drive link is required'
      });
    }

    // Validate Google Drive link format (basic validation)
    try {
      const url = new URL(driveLink);
      if (!url.hostname.includes('drive.google.com')) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid Google Drive link'
        });
      }
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: 'Invalid URL format'
      });
    }

    // Create new event with Google Drive link
    const event = new Event({
      title,
      description,
      driveLink,
      eventDate: eventDate || new Date()
    });

    await event.save();

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: event
    });
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating event',
      error: error.message
    });
  }
};

// Update event
export const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, eventDate, driveLink } = req.body;
    
    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Validate Google Drive link format if provided
    if (driveLink) {
      try {
        const url = new URL(driveLink);
        if (!url.hostname.includes('drive.google.com')) {
          return res.status(400).json({
            success: false,
            message: 'Please provide a valid Google Drive link'
          });
        }
        event.driveLink = driveLink;
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: 'Invalid URL format'
        });
      }
    }

    // Update other fields
    if (title) event.title = title;
    if (description !== undefined) event.description = description;
    if (eventDate) event.eventDate = eventDate;
    
    await event.save();
    
    res.status(200).json({
      success: true,
      message: 'Event updated successfully',
      data: event
    });
  } catch (error) {
    console.error('Error updating event:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating event',
      error: error.message
    });
  }
};

// Delete event
export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    
    const event = await Event.findByIdAndDelete(id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Event deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting event',
      error: error.message
    });
  }
};
