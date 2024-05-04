// Import necessary modules
import crypto from 'crypto';
import express from 'express';
import jwt from 'jsonwebtoken';
import { authenticateUser } from '../controllers/loginController.js';

// Create a new router
const loginRouter = express.Router();

// Define a POST route for the root path ('/')
loginRouter.post('/', async (req, res) => {
  try {
    // Destructure the email and password from the request body
    const { email, password } = req.body;

    // If the email or password is not provided, send a 400 response
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Email and password are required' });
    }

    // Authenticate the user
    const user = await authenticateUser(email, password);

    // If the user could not be authenticated, send a 401 response
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate a unique secret key for the user
    const secretKey = crypto.randomBytes(64).toString('hex');

    // Generate a JWT for the user
    const token = jwt.sign({ id: user.id }, secretKey, { expiresIn: '1h' });

    // Store the secret key in the user's record
    user.secretKey = secretKey;
    await user.save();

    // Send the token to the client
    res.json({ message: 'Login successful', user, token });
  } catch (error) {
    // If an error occurs, log the error and send a 500 response
    console.error(error);
    res
      .status(500)
      .json({ message: 'An error occurred', error: error.message });
  }
});

// Export the router
export default loginRouter;
