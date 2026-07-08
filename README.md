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

---

## 🚀 Live Deployment Guide (100% Free)

Because this platform uses a separate React frontend and Node.js backend, you will need to deploy them as two separate services and connect them. Here is the easiest, completely free way to do it using **Render** for the backend and **Vercel** for the frontend.

### Step 1: Deploy the Backend (The AI Engine) on Render
1. Go to [Render.com](https://render.com/) and sign in with GitHub.
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository.
4. Set the exact configurations:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node index.js`
   - **Instance Type:** Free
5. Click **Advanced** and add an **Environment Variable**:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** `(paste your actual API key here)`
6. Click **Create Web Service**. 
7. Wait 3-5 minutes for it to deploy. Once it says "Live", **copy the URL they give you** (it will look something like `https://thesis-api.onrender.com`).

### Step 2: Connect the Frontend to the Live Backend
1. Open the file `frontend/src/components/HeroSection.jsx` in your code editor.
2. Find the fetch request around line 198:
   ```javascript
   const response = await fetch('http://localhost:3001/api/analyze', { ... })
   ```
3. Change `http://localhost:3001` to your new live Render URL. Example:
   ```javascript
   const response = await fetch('https://thesis-api.onrender.com/api/analyze', { ... })
   ```
4. Commit and push this single line change to GitHub:
   ```bash
   git add .
   git commit -m "Update API URL for production"
   git push origin main
   ```

### Step 3: Deploy the Frontend (The UI) on Vercel
1. Go to [Vercel.com](https://vercel.com/) and sign in with GitHub.
2. Click **Add New Project** and select your GitHub repository.
3. In the configuration, edit the **Root Directory** and type `frontend`.
4. Leave everything else as default and click **Deploy**.
5. Once it finishes building, Vercel will give you a live URL to access the platform!

## License
MIT
