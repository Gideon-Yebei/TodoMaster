// Import necessary modules
import express from 'express';
import signupController from '../controllers/signupController.js';

/**
 * Express router instance for handling signup routes.
 * @type {import('express').Router}
 */
const router = express.Router();

// Define a POST route for the root path ('/')
// The signupController handles the logic for this route
router.post('/', signupController);

// Export the router
export default router;
