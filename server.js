 const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample Route for Faith Foundation Family Church
app.get('/api/announcements', (req, res) => {
    res.json([
        { id: 1, title: "Sunday Service", time: "10:00 AM", location: "Main Sanctuary" },
        { id: 2, title: "Mid-week Youth Fellowship", time: "Wednesday 6:00 PM", location: "Hall B" }
    ]);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
