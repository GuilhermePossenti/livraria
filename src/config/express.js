// src/config/express.js
const express = require('express');
const morgan = require('morgan');

const app = express();

// Middleware básicos do Express
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('combined'));
module.exports = app;