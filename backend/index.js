const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { runPipeline } = require('./aiPipeline');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/analyze', async (req, res) => {
  const { company } = req.body;
  if (!company) {
    return res.status(400).json({ error: 'Company name is required' });
  }

  console.log(`\n[INFO] Request received for: ${company}`);

  if (!process.env.GEMINI_API_KEY) {
    console.error(`[ERROR] Missing GEMINI_API_KEY`);
    return res.status(500).json({
      error: 'Missing GEMINI_API_KEY. Please configure your API keys.'
    });
  }

  try {
    const result = await runPipeline(company);
    console.log(`[INFO] Response returned`);
    res.json(result);
  } catch (error) {
    console.error(`[ERROR] Pipeline failed:`, error.stack || error);
    
    // Instead of returning dummy data, return a proper 500 error 
    // so the frontend knows the analysis failed.
    const errorMessage = error.message.includes('503') 
      ? 'The AI service is currently experiencing high demand. Please try again later.'
      : 'An error occurred while running the AI pipeline.';
      
    res.status(500).json({ error: errorMessage, details: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`[INFO] Express Server running on port ${PORT}`);
});
