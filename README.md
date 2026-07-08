# THESIS - AI Investment Research Agent

THESIS is a premium, AI-powered equity research platform that provides institutional-grade market analysis, transparent reasoning, and real-time intelligence. By leveraging the advanced Google Gemini AI model, THESIS synthesizes financial data, market news, and industry context into a definitive investment thesis with a clear conviction score.

## Features

- **Automated Research Pipeline:** Instantly generates comprehensive investment theses for any publicly traded company.
- **Explainable AI:** A transparent step-by-step breakdown of the AI's research process.
- **Bullish & Bearish Signals:** Extracts concrete positive and negative signals from recent data.
- **Cinematic UI/UX:** A highly polished, dynamic dark-mode interface featuring SVG luma-keying, floating elements, parallax effects, and smooth scroll transitions.
- **Watchlist & Markets:** Keep track of saved analyses and view global market indices.

## Tech Stack

- **Frontend:** React, Vite, Framer Motion, Lucide Icons, Custom CSS (Glassmorphism & Cyberpunk aesthetics).
- **Backend:** Node.js, Express.
- **AI Integration:** Google Gemini API (`gemini-2.5-flash` model for high-speed, stable analysis).

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- A [Google Gemini API Key](https://aistudio.google.com/)

### Installation

1. **Clone the repository** (or download the source):
   ```bash
   git clone <your-repo-url>
   cd "IIM Project"
   ```

2. **Install Dependencies:**
   Install the root dependencies, which manages both frontend and backend concurrently:
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Navigate into the `backend` folder and create a `.env` file:
   ```bash
   cd backend
   touch .env
   ```
   Add your Gemini API key to the `.env` file:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the Application:**
   From the root of the project, run:
   ```bash
   npm start
   ```
   - The backend will start on `http://localhost:3001`
   - The frontend will start on `http://localhost:5173`

## Deployment

The repository is structured to be easily deployed on modern cloud platforms:

- **Frontend:** Can be deployed as a static site on platforms like **Vercel** or **Netlify**. Set the build directory to `frontend` and the build command to `npm run build`.
- **Backend:** Can be deployed as a web service on platforms like **Render** or **Railway**. Set the root directory to `backend`, the start command to `node index.js`, and ensure you add the `GEMINI_API_KEY` to the environment variables.

*Note: For production, remember to update the fetch URL in `frontend/src/components/HeroSection.jsx` to point to your live backend URL.*

## License
MIT
