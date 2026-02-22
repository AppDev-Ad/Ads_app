// controllers/userController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient(); // It will automatically find DATABASE_URL from .env

exports.registerUser = async (req, res) => {
  try {
    const { name, mobile, address, email, deviceId } = req.body;
    const user = await prisma.user.create({
      data: { name, mobile, address, email, deviceId }
    });
    res.status(201).json({ message: "User registered successfully!", user });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(400).json({ error: "Registration failed. Device or Email might already exist." });
  }
};

// controllers/userController.js

// controllers/userController.js

exports.loginUser = async (req, res) => {
  try {
    const { mobile, deviceId } = req.body;

    // 1. Backend checks if user exists with this mobile AND deviceId
    const user = await prisma.user.findFirst({
      where: {
        mobile: mobile,
        deviceId: deviceId
      },
    });

    if (user) {
      // 2. User exists! Tell frontend it's okay to proceed with OTP
      res.status(200).json({ 
        exists: true, 
        message: "User found. Proceed to OTP verification.",
        user 
      });
    } else {
      // 3. User not found or device mismatch
      res.status(404).json({ 
        exists: false, 
        error: "User not registered or device mismatch." 
      });
    }
  } catch (error) {
    console.error("Login Check Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};