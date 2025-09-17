import HeroImage from '../models/heroImage.model.js';
import { uploadToCloudinary } from '../lib/cloudinary.js';

// Get active hero image for a specific page
export const getHeroImage = async (req, res) => {
  try {
    const { page = 'contact' } = req.params;
    
    const heroImage = await HeroImage.findOne({ 
      page, 
      isActive: true 
    });

    if (!heroImage) {
      return res.status(404).json({
        success: false,
        message: 'No active hero image found for this page'
      });
    }

    res.status(200).json({
      success: true,
      data: heroImage
    });
  } catch (error) {
    console.error('Error fetching hero image:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hero image',
      error: error.message
    });
  }
};

// Get all hero images (admin)
export const getAllHeroImages = async (req, res) => {
  try {
    const heroImages = await HeroImage.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: heroImages
    });
  } catch (error) {
    console.error('Error fetching hero images:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hero images',
      error: error.message
    });
  }
};

// Upload new hero image
export const uploadHeroImage = async (req, res) => {
  try {
    const { title, description, page = 'contact' } = req.body;
    
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
    }

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Title is required'
      });
    }

    // Upload to Cloudinary
    const uploadResult = await uploadToCloudinary(req.file.buffer, {
      folder: 'sls/hero-images',
      transformation: [
        { width: 1200, height: 400, crop: 'fill', gravity: 'center' },
        { quality: 'auto', format: 'auto' }
      ]
    });

    // Deactivate any existing active hero image for this page
    await HeroImage.updateMany(
      { page, isActive: true },
      { isActive: false }
    );

    // Create new hero image
    const heroImage = new HeroImage({
      title,
      description,
      imageUrl: uploadResult.secure_url,
      publicId: uploadResult.public_id,
      page
    });

    await heroImage.save();

    res.status(201).json({
      success: true,
      message: 'Hero image uploaded successfully',
      data: heroImage
    });
  } catch (error) {
    console.error('Error uploading hero image:', error);
    res.status(500).json({
      success: false,
      message: 'Error uploading hero image',
      error: error.message
    });
  }
};

// Update hero image
export const updateHeroImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, isActive } = req.body;

    const heroImage = await HeroImage.findById(id);
    if (!heroImage) {
      return res.status(404).json({
        success: false,
        message: 'Hero image not found'
      });
    }

    // If activating this image, deactivate others for the same page
    if (isActive) {
      await HeroImage.updateMany(
        { page: heroImage.page, isActive: true, _id: { $ne: id } },
        { isActive: false }
      );
    }

    // Update fields
    if (title) heroImage.title = title;
    if (description) heroImage.description = description;
    if (isActive !== undefined) heroImage.isActive = isActive;

    await heroImage.save();

    res.status(200).json({
      success: true,
      message: 'Hero image updated successfully',
      data: heroImage
    });
  } catch (error) {
    console.error('Error updating hero image:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating hero image',
      error: error.message
    });
  }
};

// Delete hero image
export const deleteHeroImage = async (req, res) => {
  try {
    const { id } = req.params;

    const heroImage = await HeroImage.findById(id);
    if (!heroImage) {
      return res.status(404).json({
        success: false,
        message: 'Hero image not found'
      });
    }

    await HeroImage.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Hero image deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting hero image:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting hero image',
      error: error.message
    });
  }
};
