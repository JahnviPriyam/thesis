# THESIS: Institutional AI Investment Research Platform

THESIS is a production-grade AI investment research platform designed to provide institutional-grade analysis using a transparent, explainable pipeline. It is built to evaluate companies, build a thesis, and output a verifiable recommendation with confidence metrics.

## Architecture

THESIS utilizes a highly defensive architecture separating the frontend client from the AI aggregation pipeline.

```text
                    React Frontend
                           │
                           ▼
                  POST /api/analyze
                           │
                           ▼
                 Express API Server
                           │
                           ▼
              Research Context Builder
                           │
            ┌──────────────┴──────────────┐
            ▼                             ▼
       Tavily Search              Gemini (LangChain)
            └──────────────┬──────────────┘
                           ▼
                  Schema Validation
                           ▼
                Structured JSON Response
                           ▼
                Investment Research UI
```

### The AI Pipeline
The AI pipeline utilizes **LangGraph** conceptually to manage the workflow state. While the current flow is mostly linear, implementing it via a structured chain ensures it can be extended with conditional branches, self-reflection loops, or additional tools in the future.

1. **Input Validation:** User input is received.
2. **Research Context Builder:** The backend reaches out to Tavily Search API (or gracefully degrades to mock data if keys are unavailable) to pull real-time business summaries, latest financial metrics, and relevant news.
3. **Gemini via LangChain:** The aggregated context is supplied to Gemini `1.5-pro` via LangChain's `withStructuredOutput` parser.
4. **Schema Validation:** The response is strictly validated against a predefined Zod JSON schema (ensuring we always receive explicit properties like `thesis`, `recommendation`, `confidenceExplanation`, etc).
5. **UI Rendering:** The React UI visually maps the structured output in a trust-building timeline: **Evidence → Research Process → Signals → Thesis → Decision.**

## Running Locally

### 1. Start the backend
```bash
cd server
npm install
npm start
```
*Note: If `GEMINI_API_KEY` or `TAVILY_API_KEY` are not set in your `.env` file, the backend will automatically and gracefully fall back to a mock local database to ensure the UI can still be previewed.*

### 2. Start the frontend
```bash
npm install
npm run dev
```

## Explainability
Instead of exposing raw "chain-of-thought", THESIS uses a structured **Research Process** timeline and an explicit **Evidence Summary** (Positive vs Negative Signals) immediately preceding the final thesis. This perfectly mimics the narrative structure of a top-tier analyst's report.
