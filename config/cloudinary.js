const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
  cloud_name: 'dlduifb7c',
  api_key: '177331326321995',
  api_secret: '2NOusjR9nZXkPmyF6bU1w0QoFqQ'
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    return {
      folder: 'geo_ads',
      resource_type: file.mimetype.includes('video') ? 'video' : 'image', // Auto-detects video vs image
    };
  },
});

module.exports = { cloudinary, storage };