// Import necessary modules
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

// Define the number of salt rounds for bcrypt
const saltRounds = 10;

/**
 * Hashes and stores passwords for all users in the database.
 * This function connects to the MongoDB database, retrieves all users,
 * and updates their passwords by hashing them using bcrypt.
 * @returns {Promise<void>} A promise that resolves when the passwords are updated successfully.
 */
async function hashAndStorePasswords() {
  // Connect to the MongoDB database
  await mongoose.connect('mongodb://localhost:27017/todomaster');

  // Define the User model
  const User = mongoose.model('User', new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: String,
    password: String
  }));

  // Retrieve all users
  const users = await User.find({});

  // Iterate over the users
  for (let user of users) {
    // If the user does not have a password, log a message and skip to the next user
    if (!user.password) {
      console.log(`Skipping user with ID ${user._id} because password is ${user.password}`);
      continue;
    }

    // Hash the user's password
    const hashedPassword = await bcrypt.hash(user.password, saltRounds);

    // Update the user's password in the database
    await User.updateOne({ _id: user._id }, { password: hashedPassword });
  }

  // Log a success message
  console.log('Passwords updated successfully');
}

// Call the function and log any errors
hashAndStorePasswords().catch(console.error);
