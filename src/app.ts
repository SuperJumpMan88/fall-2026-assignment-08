import express from 'express';

export const app = express();

app.use(express.json());

// Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

// Validate the two operands
function parseOperands(a: unknown, b: unknown): [number, number] | null {
  if (
    typeof a !== 'string' ||
    typeof b !== 'string' ||
    a.trim() === '' ||
    b.trim() === ''
  ) {
    return null;
  }

  const numA = Number(a);
  const numB = Number(b);

  if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
    return null;
  }

  return [numA, numB];
}

// Addition
app.get('/api/v1/add', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  const [a, b] = operands;
  return res.json({ result: a + b });
});

// Subtraction
app.get('/api/v1/subtract', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  const [a, b] = operands;
  return res.json({ result: a - b });
});

// Multiplication
app.get('/api/v1/multiply', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  const [a, b] = operands;
  return res.json({ result: a * b });
});

// Division
app.get('/api/v1/divide', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  const [a, b] = operands;

  if (b === 0) {
    return res.status(400).json({ error: 'Division by zero' });
  }

  return res.json({ result: a / b });
});