import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const user = process.env.MONGODB_USER;
const password = process.env.MONGODB_PASSWORD;
const cluster = process.env.MONGODB_CLUSTER;
const database = process.env.MONGODB_DATABASE;

console.log('user: ', user);
console.log('password: ', password);
console.log('cluster: ', cluster);
console.log('database: ', database);

const uri = `mongodb+srv://${user}:${password}@${cluster}.mongodb.net/${database}?retryWrites=true&w=majority`;

async function createUsers() {
  const client = new MongoClient(uri);

  try {
    await client.connect();

    const users = [
      { name: 'User 1', email: 'user1@example.com' },
      { name: 'User 2', email: 'user2@example.com' },
    ];

    const result = await client
      .db(database)
      .collection('users')
      .insertMany(users);

    console.log(`Inserted ${result.insertedCount} users`);
  } finally {
    await client.close();
  }
}

createUsers().catch(console.error);
