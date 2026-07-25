# Deployment Guide — DataSetIQ

DataSetIQ is designed to be deployed as two decoupled services:
1. **Backend Server (Express)** — Deployed to Render, Railway, or Fly.io
2. **Frontend Client (Next.js)** — Deployed to Vercel

---

## Step 1: Deploy Backend Server (Render / Railway)

### Deploying to Render
1. Push your repository to GitHub.
2. Go to [Render Dashboard](https://dashboard.render.com/) and click **New +** → **Web Service**.
3. Connect your GitHub repository.
4. Set the **Root Directory** to `server`.
5. Set build & start commands:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
6. Add Environment Variables under **Environment**:
   - `OPENAI_API_KEY`: Your OpenAI API Key
   - `PORT`: `4000` (or leave default, Render sets `PORT` automatically)
   - `CLIENT_ORIGIN`: Temporary placeholder (e.g. `http://localhost:3000`), will be updated in Step 3.
7. Click **Create Web Service**. Note the deployed server URL (e.g., `https://datasetiq-server.onrender.com`).

---

## Step 2: Deploy Frontend Client (Vercel or Netlify)

### Option A: Deploying to Netlify
1. With the `netlify.toml` file included in the repository root, Netlify automatically detects the configuration.
2. In Netlify Dashboard:
   - Click **Add new site** → **Import an existing project**.
   - Select your GitHub repository.
   - Set **Base directory**: `client`
   - Set **Build command**: `npm run build`
   - Set **Publish directory**: `.next`
3. Add Environment Variable:
   - `NEXT_PUBLIC_API_URL`: Set to your deployed backend URL from Step 1 (e.g., `https://datasetiq-server.onrender.com`).
4. Click **Deploy site**.

### Option B: Deploying to Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New...** → **Project**.
2. Import your GitHub repository.
3. Set the **Root Directory** to `client`.
4. Add Environment Variables:
   - `NEXT_PUBLIC_API_URL`: Set to your deployed server URL from Step 1 (e.g., `https://datasetiq-server.onrender.com`).
5. Click **Deploy**. Note your final frontend URL (e.g., `https://datasetiq.netlify.app` or `https://datasetiq.vercel.app`).

---

## Step 3: Update Backend CORS Environment Variable

1. Return to your Render/Railway dashboard for the backend service.
2. Update the `CLIENT_ORIGIN` environment variable to match your Vercel URL:
   - `CLIENT_ORIGIN`: `https://datasetiq.vercel.app`
3. Save changes and trigger a redeploy of the backend service.

---

## Verification

Open your Vercel URL (`https://datasetiq.vercel.app`) in browser:
- Try selecting a preset example chip or typing a project idea.
- Confirm end-to-end recommendation generation and PDF/Markdown export.
