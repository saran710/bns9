'use strict';

// Vercel Serverless Function Entry Point (Free / Hobby Plan Compatible)
// Routes all /api/* requests through the Buildnest Solutions HTTP handler.
const { handleRequest } = require('../server');

module.exports = async (req, res) => {
  return handleRequest(req, res);
};
