// Import necessary modules
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

// Load environment variables from .env file
dotenv.config();

/**
 * Express application instance.
 *
 * @type {import('express').Express}
 */
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Import the login and signup routers
import loginRouter from './api/routes/loginRouter.js';
import signupRouter from './api/routes/signupRouter.js';

// Use the login and signup routers for the '/login' and '/signup' paths, respectively
app.use('/login', loginRouter);
app.use('/signup', signupRouter);

// Define a GET route for the root path ('/')
app.get('/', (req, res) => {
  res.json({ message: 'Hello, World!' });
});

// Export the Express application
export default app;
