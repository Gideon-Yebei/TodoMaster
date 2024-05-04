// Import the bcrypt module
import bcrypt from 'bcrypt';

// Define the number of salt rounds for bcrypt
const saltRounds = 10;

/**
 * The plain password provided as a command line argument.
 * @type {string}
 */
const plainPassword = process.argv[2];

// If no password is provided, log an error message and exit the process
if (!plainPassword) {
  console.error('Please provide a password as a command-line argument.');
  process.exit(1);
}

// Hash the password using bcrypt
bcrypt.hash(plainPassword, saltRounds, function(err, hash) {
  // If an error occurs, log the error and return
  if (err) {
    console.error(err);
    return;
  }
  // Log the hashed password
  console.log(hash);
});
