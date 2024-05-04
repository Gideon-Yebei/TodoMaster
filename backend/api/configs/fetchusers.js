// Import the MongoClient class from the mongodb module
import { MongoClient } from 'mongodb';

// Define the connection string for the MongoDB server
const uri = 'mongodb://localhost:27017';

// Define options for the MongoDB client
const options = {
  connectTimeoutMS: 200000, // The number of milliseconds to wait before timing out a connection attempt
  socketTimeoutMS: 200000, // The number of milliseconds to wait before timing out a socket operation
};

/**
 * Fetches users from the database.
 * @returns {Promise<void>} A promise that resolves when the users are fetched.
 */
async function fetchUsers() {
  // Create a new MongoDB client
  const client = new MongoClient(uri, options);

  try {
    // Connect to the MongoDB server
    await client.connect();

    // Get a cursor to all documents in the 'users' collection in the 'todomaster' database
    const cursor = client.db('todomaster').collection('users').find();

    // Convert the cursor to an array of users
    const users = await cursor.toArray();

    // Log the fetched users
    console.log(users);
  } finally {
    // Close the MongoDB client
    await client.close();
  }
}

// Call the fetchUsers function and log any errors
fetchUsers().catch(console.error);
