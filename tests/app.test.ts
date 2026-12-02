import { describe, it, expect } from 'vitest';
import supertest from 'supertest';
import { app } from '../src/app.js';

const request = supertest(app);

// Health endpoint — do not modify
describe('GET /health', () => {
  it('should return 200 OK', async () => {
    const res = await request.get('/health');
    expect(res.statusCode).toEqual(200);
  });
});

// Addition tests
describe('GET /api/v1/add', () => {
  it('should return the sum of two numbers', async () => {
    const res = await request.get('/api/v1/add?a=5&b=3');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ result: 8 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/add?a=-5&b=3');
    expect(res.body).toEqual({ result: -2 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/add?a=5');
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/add?a=hello&b=3');
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// Subtraction tests
describe('GET /api/v1/subtract', () => {
  it('should return the difference of two numbers', async () => {
    const res = await request.get('/api/v1/subtract?a=10&b=4');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ result: 6 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/subtract?a=-5&b=3');
    expect(res.body).toEqual({ result: -8 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/subtract?a=5');
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/subtract?a=hello&b=3');
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// Multiplication tests
describe('GET /api/v1/multiply', () => {
  it('should return the product of two numbers', async () => {
    const res = await request.get('/api/v1/multiply?a=5&b=3');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ result: 15 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/multiply?a=-5&b=3');
    expect(res.body).toEqual({ result: -15 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/multiply?a=5');
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/multiply?a=hello&b=3');
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// Division tests
describe('GET /api/v1/divide', () => {
  it('should return the quotient of two numbers', async () => {
    const res = await request.get('/api/v1/divide?a=10&b=2');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ result: 5 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/divide?a=-10&b=2');
    expect(res.body).toEqual({ result: -5 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/divide?a=10');
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/divide?a=hello&b=2');
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 when b is 0 (division by zero)', async () => {
    const res = await request.get('/api/v1/divide?a=10&b=0');
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: 'Division by zero' });
  });
});