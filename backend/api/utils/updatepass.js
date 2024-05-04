import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const saltRounds = 10;

async function hashAndStorePasswords() {
  await mongoose.connect('mongodb://localhost:27017/todomaster');

  const User = mongoose.model('User', new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: String,
    password: String
  }));

  const users = await User.find({});

  for (let user of users) {
    if (!user.password) {
      console.log(`Skipping user with ID ${user._id} because password is ${user.password}`);
      continue;
    }

    const hashedPassword = await bcrypt.hash(user.password, saltRounds);
    await User.updateOne({ _id: user._id }, { password: hashedPassword });
  }

  console.log('Passwords updated successfully');
}

hashAndStorePasswords().catch(console.error);
