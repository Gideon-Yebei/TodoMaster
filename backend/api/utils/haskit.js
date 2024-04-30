import bcrypt from 'bcrypt';

const saltRounds = 10;
const plainPassword = process.argv[2];

if (!plainPassword) {
  console.error('Please provide a password as a command-line argument.');
  process.exit(1);
}

bcrypt.hash(plainPassword, saltRounds, function(err, hash) {
  if (err) {
    console.error(err);
    return;
  }
  console.log(hash);
});
