import express from 'express';
import multer from 'multer';
import { 
  getHeroImage, 
  getAllHeroImages, 
  uploadHeroImage, 
  updateHeroImage, 
  deleteHeroImage 
} from '../controllers/heroImage.controller.js';
import { protectRoute, adminRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Public routes
router.get('/:page', getHeroImage);

// Protected admin routes
router.use(protectRoute);
router.use(adminRoute);

router.get('/', getAllHeroImages);
router.post('/upload', upload.single('image'), uploadHeroImage);
router.put('/:id', updateHeroImage);
router.delete('/:id', deleteHeroImage);

export default router;


