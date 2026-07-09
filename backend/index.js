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
    // Return a structured error response that matches the schema just enough to not crash the UI
    res.json({
        company: company,
        ticker: "ERR",
        sector: "N/A",
        price: "$0.00",
        recommendation: "PASS",
        confidence: 0,
        confidenceExplanation: ["⚠ Error during analysis pipeline"],
        thesis: "An error occurred while running the AI pipeline. " + error.message,
        positiveSignals: [],
        negativeSignals: ["Pipeline Failure"],
        metrics: [],
        news: [],
        sources: []
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`[INFO] Express Server running on port ${PORT}`);
});
