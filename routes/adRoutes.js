// routes/adRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { storage } = require('../config/cloudinary'); // Import the config we just created
const adController = require('../controllers/adController');

// Initialize multer with Cloudinary storage
const upload = multer({ storage });

/**
 * Route: POST /api/ads/create
 * Middleware: upload.array('media', 5) 
 * This allows the frontend to send up to 5 files under the field name 'media'
 */
router.post('/create', upload.array('media', 5), adController.createAd);
// routes/adRoutes.js
router.get('/my-ads/:userId', adController.getMyAds);

module.exports = router;