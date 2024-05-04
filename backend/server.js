import bodyParser from 'body-parser';
import cors from 'cors';
import { config } from 'dotenv';
import express from 'express';
config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

import loginRouter from './api/routes/loginRouter.js';
app.use('/login', loginRouter); // use the login router

import signupRouter from './api/routes/signupRouter.js';
app.use('/signup', signupRouter); // use the signup router

app.get('/', (req, res) => {
  res.json({ message: 'Hello, World!' });
});

export default app;
