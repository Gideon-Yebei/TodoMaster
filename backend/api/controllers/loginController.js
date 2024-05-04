import bcrypt from 'bcrypt';
import User from '../models/User.js';
import mongoose from 'mongoose';

mongoose.connect('mongodb://localhost:27017/todomaster');

export async function authenticateUser(email, password) {
  // Find the user by email
  const user = await User.findOne({ email });

  // If the user was not found or the password is not provided, return null
  if (!user || !password) {
    return null;
  }

  // If the user's password is not stored or the provided password is incorrect, return null
  if (!user.password || !await bcrypt.compare(password, user.password)) {
    return null;
  }

  // Return the user
  return user;
}
