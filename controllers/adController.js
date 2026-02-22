// controllers/adController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createAd = async (req, res) => {
  try {
    /** * 1. Extract file URLs from Cloudinary.
     * Multer-storage-cloudinary puts the file paths in 'req.files'.
     */
    const uploadedMedia = req.files ? req.files.map(file => file.path) : [];

    // 2. Extract the rest of the data from the body.
    const { 
      type, title, description, whatsapp, 
      phoneNumber, startDate, endDate, latitude, longitude, radius, userId 
    } = req.body;

    const newAd = await prisma.ad.create({
      data: {
        type,
        title,
        description,
        // Use the URLs from Cloudinary instead of the body.
        mediaUrls: uploadedMedia, 
        whatsapp,
        phoneNumber,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        radius: parseFloat(radius),
        userId: parseInt(userId) // Ensure this is an Integer.
      }
    });

    res.status(201).json({ message: "Ad posted successfully!", ad: newAd });
  } catch (error) {
    console.error("Ad Creation Error:", error);
    res.status(400).json({ error: "Failed to post ad. Check all fields." });
  }
};

// controllers/adController.js

exports.getMyAds = async (req, res) => {
  try {
    const { userId } = req.params; // Get the ID from the URL

    const myAds = await prisma.ad.findMany({
      where: {
        userId: parseInt(userId) // Only fetch ads belonging to this user
      },
      orderBy: {
        createdAt: 'desc' // Show newest ads first
      }
    });

    res.status(200).json(myAds);
  } catch (error) {
    console.error("Fetch My Ads Error:", error);
    res.status(500).json({ error: "Could not fetch your ads." });
  }
};