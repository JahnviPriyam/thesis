# THESIS - AI Investment Research Agent

**Public Link:** [https://thesis-2bhb.vercel.app/](https://thesis-2bhb.vercel.app/)

Welcome to THESIS! I built this project to explore how generative AI can transform the dense, often overwhelming world of equity research into something clean, actionable, and visually stunning. 

## 📖 Overview
THESIS is an AI-powered equity research platform that acts like a senior institutional analyst. You give it a company ticker, and it synthesizes financial data, market context, and potential risks into a definitive investment thesis with a clear "Buy/Hold/Pass" conviction score.

The goal wasn't just to wrap an API call in a UI, but to build a cinematic, premium experience. I wanted the interface to feel dynamic and alive, using micro-animations, glassmorphism, and a dark-mode aesthetic to make the research process feel like you're tapping into a futuristic terminal.

## ⚙️ How to Run It

### Setup Steps
1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd "IIM Project"
   ```

2. **Install dependencies:**
   (This project uses a root package.json to concurrently run both frontend and backend)
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Navigate into the `backend` folder and create a `.env` file. You will need a Google Gemini API key.
   ```bash
   cd backend
   touch .env
   ```
   Add your key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Fire it up:**
   From the root of the project, run:
   ```bash
   npm start
   ```
   - Backend runs on `http://localhost:3001`
   - Frontend runs on `http://localhost:5173`

## 🧠 How it Works

The architecture is split between a React/Vite frontend and an Express/Node.js backend, communicating via REST.

**The Frontend:**
I leaned heavily into `framer-motion` for the UI. When you search for a ticker, the app transitions through several visual "phases" (idle -> processing -> cinematic focus -> flash) to build anticipation while the AI does its thinking. The dashboard itself is completely componentized (Hero, Dashboard, Markets, Watchlist).

**The Backend (The AI Pipeline):**
I used `LangGraph` and `@langchain/google-genai` to construct the AI reasoning loop.
1. **Context Building:** The app sets up the prompt context.
2. **LLM Generation:** It queries `gemini-2.5-flash` with a strict system prompt, demanding the output be formatted as a specific JSON schema.
3. **Validation & Mapping:** The raw output is cleaned, mapped to our expected data structure, and validated using `Zod`. If the LLM hallucinates the JSON structure, the backend attempts to gracefully map the data or catches the error to prevent front-end crashes.

## ⚖️ Key Decisions & Trade-offs

- **Model Choice:** I chose `gemini-2.5-flash`. While larger models (like GPT-4o or Gemini Pro) might offer slightly deeper reasoning, speed is critical for a web UI. `flash` is incredibly fast, allowing the user to get a report in seconds without staring at a loading spinner forever.
- **Strict JSON Parsing vs. Streaming:** I opted for a single strict JSON response rather than streaming the text. Streaming looks cool, but because I wanted a highly structured dashboard (with specific cards for positive signals, metrics, and confidence scores), I needed the complete, structured data object to render the UI components correctly. The trade-off is the user has to wait a few seconds before seeing anything. I mitigated this with the dynamic "processing" animations in the hero section.
- **Error Handling:** Initially, if the LLM failed to return valid JSON, the UI crashed. I implemented a fallback mechanism, but ultimately improved the error handling to gracefully display HTTP 500 errors on the frontend if the Gemini API is overloaded (which happens occasionally on the free tier).

## 📊 Example Runs

Here is how the agent typically responds:
- **AAPL (Apple):** Usually returns a `BUY` or `HOLD`. It highlights strong services revenue and brand loyalty (Positive Signals) but flags dependency on iPhone sales cycles and regulatory scrutiny (Negative Signals).
- **TSLA (Tesla):** Often returns `HOLD` or `PASS`. The thesis usually revolves around incredible engineering and energy potential, weighed heavily against intense EV competition in China and high valuation multiples.

## 🛠️ What I Would Improve With More Time

1. **Live Data Integration:** Currently, the LLM relies heavily on its training data. With more time, I would fully implement the `Tavily` search API or a financial data provider (like Polygon.io or AlphaVantage) in the `buildContextNode` to feed the LLM real-time stock prices and breaking news before it generates the report.
2. **User Accounts:** A database (like Supabase or Firebase) to save user watchlists persistently across sessions, rather than relying on `localStorage`.
3. **Streaming Fallback:** Implement a hybrid approach where the "Investment Thesis" text streams in real-time, while the structured metrics wait for the final JSON payload.

## 🎁 BONUS: Building with AI

As requested for the bonus points, this entire project was built alongside an AI agent (Google's internal agentic coding assistant). We pair-programmed the architecture, debugged LLM parsing errors, designed the CSS animations, and refined the LangGraph pipeline together. 

I've included the conversation logs that show the iterative process of building this platform—from initial component scaffolding to debugging edge cases in the Gemini API response. It was an incredible experience that significantly accelerated the development cycle while allowing me to focus on high-level architecture and design decisions!
