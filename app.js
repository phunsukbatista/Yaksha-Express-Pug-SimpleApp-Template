const express = require('express');
const path = require('path');
const app = express();

// Set up Pug as the templating engine

// Serve static files (e.g., CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Home route

// About route

// Contact route

module.exports = app;