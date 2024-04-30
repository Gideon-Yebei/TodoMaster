import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class User {
  static findOne({ email }) {
    const dbPath = path.join(__dirname, '../database/db.json');
    const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    return db.users.find((user) => user.email === email);
  }
}
