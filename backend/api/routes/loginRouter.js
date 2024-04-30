import express from 'express';
import { authenticateUser } from '../controllers/authenticateUser.js';

const loginRouter = express.Router();

loginRouter.post('/', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await authenticateUser(email, password);

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({ message: 'Login successful', user });
  } catch (error) {
  console.error(error);
  res.status(500).json({ message: 'An error occurred', error: error.message });
}
});

export default loginRouter;
