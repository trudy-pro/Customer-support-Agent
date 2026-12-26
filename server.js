import express from 'express';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import {webSearchRetrievalAgent} from './webSearchRetrievalAgent.js';

const app = express();
const port = process.env.PORT || 3000;

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json({ limit: '10kb' })); // Parse JSON bodies (reject huge payloads)

// Limit how often one visitor can ask questions, so nobody can run up the OpenAI bill
const askLimiter = rateLimit({
  windowMs: 2 * 60 * 1000,  // 2 minutes
  limit: 4,                 // max 4 questions per IP per window
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many questions. Please wait a few minutes and try again.' },
});
const MAX_QUESTION_LENGTH = 1000;
app.use(express.static(path.join(__dirname, 'public'))); // Serve ONLY the public folder (never .env or server code)

// API endpoint for asking questions
app.post('/api/ask', askLimiter, async (req, res) => {
  const { question } = req.body;
  console.log(`Server received question: ${question}`)

  if (typeof question !== 'string' || !question.trim()) {
    return res.status(400).json({ error: 'Question is required' });
  }
  if (question.length > MAX_QUESTION_LENGTH) {
    return res.status(400).json({ error: `Question must be under ${MAX_QUESTION_LENGTH} characters.` });
  }

  try {
    // *** Call the SELECTED RAG function ***
    const responseData = await webSearchRetrievalAgent(question)
    res.json(responseData);
  } catch (error) {
    console.error('API Error:', error);
    // Provide a generic error structure
    res.status(500).json({
      error: 'Failed to process the question.',
      answer: 'An error occurred while processing your request.', // Ensure answer field exists
      sources: null,
      // Conditionally add classification/toolUsed if relevant to the mode
      classification: null,
      toolUsed: null
    });
  }
});

// Serve the main HTML file for the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
