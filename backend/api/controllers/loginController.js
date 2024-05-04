// Import necessary modules
import bcrypt from 'bcrypt';
import connectDB from '../configs/connect.js';
import User from '../models/User.js';

// Connect to the database
connectDB();

/**
 * Authenticates a user by email and password.
 * @param {string} email - The email of the user.
 * @param {string} password - The password of the user.
 * @returns {Promise<Object|null>} - The authenticated user object, or null if authentication fails.
 */
export async function authenticateUser(email, password) {
  // Find the user by email
  const user = await User.findOne({ email });

  // If the user was not found or the password is not provided, return null
  if (!user || !password) {
    return null;
  }

  // If the user's password is not stored or the provided password is incorrect, return null
  if (!user.password || !(await bcrypt.compare(password, user.password))) {
    return null;
  }

  // Return the user
  return user;
}
