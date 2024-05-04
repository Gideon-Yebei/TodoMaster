import { MongoClient } from 'mongodb';

const uri = 'mongodb://localhost:27017';

const options = {
  connectTimeoutMS: 200000,
  socketTimeoutMS: 200000,
};

async function fetchUsers() {
  const client = new MongoClient(uri, options);

  try {
    await client.connect();

    const cursor = client.db('todomaster').collection('users').find();

    const users = await cursor.toArray();

    console.log(users);
  } finally {
    await client.close();
  }
}

fetchUsers().catch(console.error);
