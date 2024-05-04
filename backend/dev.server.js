// Import the dotenv module
import dotenv from 'dotenv';
// Load environment variables from a .env file into process.env
dotenv.config();

// Import the Express application from server.js
import app from './server.js';

/**
 * The port number for the server.
 * This is taken from the PORT environment variable, or defaults to 5000 if PORT is not set.
 * @type {number}
 */
const port = process.env.PORT || 5000;

// Start the server
app.listen(port, () => {
  // Log a message when the server starts successfully
  console.log(`Server is running at http://localhost:${port}`);
});
