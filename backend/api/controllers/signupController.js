// Import the User model
import User from '../models/User.js';

/**
 * Handles the signup functionality.
 *
 * @param {Object} req - The request object, which includes the user's details in the body.
 * @param {Object} res - The response object, used to send responses back to the client.
 * @returns {Promise<void>} - A promise that resolves when the signup process is complete.
 */
const signup = async (req, res) => {
  // Destructure the user's details from the request body
  const { firstName, lastName, email, password } = req.body;

  try {
    // Check if a user with the given email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      // If a user with the given email already exists, send a 400 response
      return res.status(400).json({ message: 'User already exists' });
    }

    // If no user with the given email exists, create a new user
    const user = new User({ firstName, lastName, email, password });
    await user.save();

    // Send a 200 response indicating that the user was created successfully
    res.status(200).json({ message: 'User created successfully' });
  } catch (error) {
    // If an error occurs, send a 500 response with the error message
    res.status(500).json({ message: error.message });
  }
};

// Export the signup function as the default export
export default signup;
