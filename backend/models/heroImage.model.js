import mongoose from 'mongoose';

const heroImageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: false,
    trim: true,
    default: ''
  },
  imageUrl: {
    type: String,
    required: true
  },
  publicId: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  page: {
    type: String,
    enum: ['contact', 'about', 'home'],
    default: 'contact'
  }
}, {
  timestamps: true
});

// Ensure only one active hero image per page
heroImageSchema.index({ page: 1, isActive: 1 }, { unique: true, partialFilterExpression: { isActive: true } });

const HeroImage = mongoose.model('HeroImage', heroImageSchema);

export default HeroImage;
