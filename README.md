# 🎯 DataSetIQ — AI Dataset Recommendation Engine

DataSetIQ is an AI-powered dataset recommendation and project scoping engine. Give it a machine learning or data science project idea (e.g., *"Predict house prices"* or *"Customer churn prediction"*), and it instantly generates a structured, end-to-end project guide:
- **📊 Datasets**: 2-3 real-world datasets with source links + optional live Kaggle API dataset search
- **🤖 Algorithms**: 5-8 recommended ML/DL algorithms suited for the task
- **🧹 Data Preprocessing & Feature Engineering**: Actionable cleaning & feature creation ideas
- **📈 Evaluation Metrics & Visual Charts**: Recharts horizontal model suitability bar chart & roadmap milestone donut chart
- **🗺️ Interactive Roadmap**: Step-by-step milestone checklist with completion states
- **💼 Resume Experience Bullets**: AI-generated action verb + outcome bullet point generator
- **📄 GitHub README Generator**: One-click production-grade `README.md` generator
- **⬇️ Exports**: Export recommendation summaries directly as Markdown (`.md`) or PDF (`.pdf`)

---

## 🛠 Tech Stack

- **Frontend (`client/`)**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, Recharts, jsPDF, Lucide React
- **Backend (`server/`)**: Node.js + Express, TypeScript, Zod validation, OpenAI SDK (`gpt-4o-mini`), Express Rate Limit, Kaggle API integration
- **Caching**: Local sample cache for instant demo responses without hitting OpenAI API

---

## 🔌 Backend API Routes

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/recommend` | Main AI recommendation generator endpoint |
| `GET` | `/api/kaggle-search?q=<query>` | Optional live search of public Kaggle datasets via Kaggle API |
| `POST` | `/api/resume-bullets` | Generates 3 resume bullet points from recommendation |
| `POST` | `/api/generate-readme` | Generates complete GitHub `README.md` markdown text |

---

## 🚀 Setup & Local Development

### 1. Install Dependencies

**Backend Server:**
```bash
cd server
npm install
```

**Frontend Client:**
```bash
cd client
npm install
```

### 2. Configure Environment Variables

**Backend (`server/.env`):**
```env
OPENAI_API_KEY=your_openai_api_key
PORT=4000
CLIENT_ORIGIN=http://localhost:3000

# Optional (for live Kaggle dataset search)
KAGGLE_USERNAME=your_kaggle_username
KAGGLE_KEY=your_kaggle_api_key
```

**Frontend (`client/.env.local`):**
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### 3. Run Development Servers

**Express Server (Port 4000):**
```bash
cd server
npm run dev
```

**Next.js Client (Port 3000):**
```bash
cd client
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Production Deployment

For full production deployment instructions (deploying Express to Render/Railway and Next.js to Vercel), see [DEPLOY.md](file:///c:/Users/l/Desktop/Datasetiq/DEPLOY.md).
