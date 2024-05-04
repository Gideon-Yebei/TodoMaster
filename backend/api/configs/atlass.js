// Import necessary modules
import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcrypt';

// Get the directory of the current file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// Get MongoDB credentials and database info from environment variables
const user = process.env.MONGODB_USER;
const password = process.env.MONGODB_PASSWORD;
const cluster = process.env.MONGODB_CLUSTER;
const database = process.env.MONGODB_DATABASE;

// Log the loaded environment variables
console.log('user: ', user);
console.log('password: ', password);
console.log('cluster: ', cluster);
console.log('database: ', database);

// Construct the MongoDB connection string
const uri = `mongodb+srv://${user}:${password}@${cluster}.mongodb.net/${database}?retryWrites=true&w=majority`;

/**
 * Creates users in the database.
 * @returns {Promise<void>} A promise that resolves when the users are created.
 */
async function createUsers() {
  // Create a new MongoDB client
  const client = new MongoClient(uri);

  try {
    // Connect to the MongoDB server
    await client.connect();

    // Define the users to be created
    const users = [
      { firstName: 'John', lastName: 'Doe', email: 'john@example.com', password: 'password1' },
      { firstName: 'Jane', lastName: 'Doe', email: 'jane@example.com', password: 'password2' },
      { firstName: 'Bob', lastName: 'Smith', email: 'bob@example.com', password: 'password3' },
      { firstName: 'Alice', lastName: 'Johnson', email: 'alice@example.com', password: 'password4' }
    ];

    // Hash the passwords
    const saltRounds = 10;
    for (let user of users) {
      user.password = await bcrypt.hash(user.password, saltRounds);
    }

    // Insert the users into the 'users' collection in the database
    const result = await client
      .db(database)
      .collection('users')
      .insertMany(users);

    // Log the number of inserted users
    console.log(`Inserted ${result.insertedCount} users`);
  } finally {
    // Close the MongoDB client
    await client.close();
  }
}

// Call the createUsers function and log any errors
createUsers().catch(console.error);
