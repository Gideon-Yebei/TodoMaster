import bcrypt from 'bcrypt';
import { User } from '../models/users.js';

export async function authenticateUser(email, password) {
  const user = User.findOne({ email });

  if (!user) {
    return null;
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return null;
  }

  return user;
}
