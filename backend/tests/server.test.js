import request from 'supertest';
import app from '../server';

describe('Server', () => {
  it('should return a 200 status code for the root endpoint', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
  });

  it('should return a "Hello, World!" message for the root endpoint', async () => {
    const response = await request(app).get('/');
    expect(response.body).toEqual({ message: 'Hello, World!' });
  });
});
