const express = require('express');
const cors = require('cors');
const app = express();

// --- CORS CONFIGURATION ---
// Allow all origins (easiest for development)
app.use(cors({
    origin: '*' 
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Sync
const db = require("./src/models"); 
db.sequelize.sync(); 

// Routes
const authRoutes = require('./src/routes/v1/auth.routes');
app.use('/api/v1/auth', authRoutes);

module.exports = app;