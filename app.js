const express = require('express');
const path = require('path');

const webRoutes = require('./routes/web');

const app = express();

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));