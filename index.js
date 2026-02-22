const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const adRoutes = require('./routes/adRoutes');

const app = express();
app.use(cors());
app.use(express.json()); // Parses JSON from Postman/Mobile

// Use the routes with a prefix
app.use('/api/users', userRoutes);
app.use('/api/ads', adRoutes);
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
    console.log(`🚀 Test registration at http://localhost:5000/api/users/register`);
});