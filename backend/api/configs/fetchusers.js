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

const options = {
  connectTimeoutMS: 200000,
  socketTimeoutMS: 200000,
};

async function fetchUsers() {
  const client = new MongoClient(uri, options);

  try {
    await client.connect();

    const cursor = client.db('sample_mflix').collection('users').find();

    const users = await cursor.toArray();

    console.log(users);
  } finally {
    await client.close();
  }
}

fetchUsers().catch(console.error);
