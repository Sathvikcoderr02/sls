import cloudinary from '../lib/cloudinary.js';
import multer from 'multer';

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

export const uploadMiddleware = upload.single('photo');

export const uploadFacultyPhoto = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        // Upload to Cloudinary
        const result = await cloudinary.uploader.upload_stream(
            {
                resource_type: 'image',
                folder: 'sls/faculty', // Organize images in a folder
                transformation: [
                    { width: 400, height: 400, crop: 'fill', gravity: 'face' },
                    { quality: 'auto', format: 'auto' }
                ]
            },
            (error, result) => {
                if (error) {
                    console.error('Cloudinary upload error:', error);
                    return res.status(500).json({ 
                        message: 'Failed to upload image',
                        error: error.message 
                    });
                }
                
                res.json({
                    success: true,
                    imageUrl: result.secure_url,
                    publicId: result.public_id
                });
            }
        ).end(req.file.buffer);

    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ 
            message: 'Upload failed',
            error: error.message 
        });
    }
};

export const deleteFacultyPhoto = async (req, res) => {
    try {
        const { publicId } = req.params;
        
        if (!publicId) {
            return res.status(400).json({ message: 'Public ID is required' });
        }

        // Delete from Cloudinary
        const result = await cloudinary.uploader.destroy(publicId);
        
        if (result.result === 'ok') {
            res.json({ 
                success: true, 
                message: 'Image deleted successfully' 
            });
        } else {
            res.status(404).json({ 
                success: false, 
                message: 'Image not found' 
            });
        }

    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ 
            message: 'Delete failed',
            error: error.message 
        });
    }
};
