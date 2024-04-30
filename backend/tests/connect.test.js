import { MongoClient } from 'mongodb';

const username = 'computerscienceprojects2023';
const password = encodeURIComponent('mongodb4maringo');
const cluster = 'maringo.mpae9j0.mongodb.net';
const database = 'maringo';

const uri = `mongodb+srv://${username}:${password}@${cluster}/${database}?retryWrites=true&w=majority`;

describe('Database Connection', () => {
  it('should connect to the database without error', async () => {
    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db(database);
    expect(db).toBeDefined();
    await client.close();
  }, 100000);
});
