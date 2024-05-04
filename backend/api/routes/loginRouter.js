import express from 'express';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { authenticateUser } from '../controllers/loginController.js';

const loginRouter = express.Router();

loginRouter.post('/', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await authenticateUser(email, password);

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate a unique secret key for the user
    const secretKey = crypto.randomBytes(64).toString('hex');

    // Generate a token with the user id and the secret key
    const token = jwt.sign({ id: user.id }, secretKey, { expiresIn: '1h' });

    // Store the secret key in the user's record for later verification
    user.secretKey = secretKey;
    await user.save();

    // Send the token to the client
    res.json({ message: 'Login successful', user, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'An error occurred', error: error.message });
  }
});

export default loginRouter;
