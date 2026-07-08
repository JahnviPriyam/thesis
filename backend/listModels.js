require('dotenv').config();
const fetch = global.fetch || require('node-fetch');

async function listModels() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    console.error('GEMINI_API_KEY not found in environment. Add it to .env or export it.');
    process.exit(1);
  }

  const url = `https://generativelanguage.googleapis.com/v1/models?key=${encodeURIComponent(key)}`;
  console.log('Requesting models list from v1 endpoint...');
  try {
    const res = await fetch(url);
    const json = await res.json();
    console.log('Status:', res.status);
    console.log(JSON.stringify(json, null, 2));
  } catch (e) {
    console.error('Failed to fetch models:', e.message || e);
    process.exit(1);
  }
}

listModels();
