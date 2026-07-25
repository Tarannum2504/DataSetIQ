# 🎯 DataSetIQ — AI Dataset Recommendation Engine

> **DataSetIQ** is an AI-powered project planning and dataset recommendation engine built for data scientists, machine learning engineers, and researchers. Provide any machine learning or data science project idea (e.g., *"Customer Churn Prediction"*, *"Real-time Financial Fraud Detection"*), and DataSetIQ generates a structured, production-ready project blueprint in seconds.

---

## ✨ Features

- 📊 **Curated Dataset Recommendations**: Recommends real-world datasets complete with direct download links, dataset size, license, and key features.
- 🔍 **Live Kaggle API Dataset Search**: Real-time integration with Kaggle's public dataset registry to search and attach live Kaggle datasets.
- 🤖 **ML/DL Algorithm Selection**: Ranked algorithm suggestions tailored to problem type (classification, regression, NLP, computer vision, time-series) with pros/cons and implementation guidance.
- 🧹 **Preprocessing & Feature Engineering**: Practical data cleaning steps, missing value strategies, encoding techniques, and domain-specific feature creation ideas.
- 📈 **Interactive Visual Analytics**:
  - Recharts horizontal bar chart showing model suitability scores.
  - Interactive roadmap milestone donut chart tracking project completion.
- 🗺️ **Step-by-step Project Roadmap**: Interactive checklist mapping project milestones from data acquisition to deployment.
- 💼 **AI Resume Experience Generator**: Generates high-impact action-verb + outcome bullet points ready for your resume.
- 📄 **GitHub README Generator**: One-click generation of a production-grade GitHub `README.md` for your machine learning project.
- ⬇️ **Export Capabilities**: Export full project plans into clean Markdown (`.md`) or PDF (`.pdf`) documents.
- ⚡ **Offline Demo Cache**: Includes pre-cached sample responses so the application functions seamlessly even without API key configuration.

---

## 🖼️ Screenshots

> *Below are UI previews of the DataSetIQ Mission Control dashboard.*

```
+-----------------------------------------------------------------------------------+
|  DataSetIQ  |  AI Project Planner & Mission Control               [ Dark Mode ]  |
+-----------------------------------------------------------------------------------+
|  [ Input Project Idea: "Predict House Prices with Geospatial & Market Features" ] |
|  [ Generate Project Blueprint ]  [ Try Sample: Fraud Detection ]                   |
+-----------------------------------------------------------------------------------+
|  [ Overview ]  [ Datasets (3) ]  [ Algorithms (6) ]  [ Preprocessing ]  [ Roadmap ]|
|                                                                                   |
|  +-------------------------------------+  +------------------------------------+  |
|  | Algorithm Suitability (%)           |  | Roadmap Milestone Completion       |  |
|  | XGBoost           [========] 95%    |  | [Chart: 4/7 Milestones Completed]  |  |
|  | Random Forest     [======  ] 85%    |  +------------------------------------+  |
|  | LightGBM          [========] 92%    |                                          |  |
|  +-------------------------------------+                                          |  +-----------------------------------------------------------------------------------+
```

*(Placeholders for actual screenshot images)*
- **Dashboard Overview**: `docs/screenshots/dashboard-overview.png`
- **Dataset & Kaggle Search**: `docs/screenshots/datasets-search.png`
- **Interactive Roadmap**: `docs/screenshots/roadmap-checklist.png`

---

## 🛠️ Tech Stack

### Frontend (`/client`)
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS & Lucide Icons
- **Data Visualization**: Recharts
- **Export Utility**: jsPDF
- **HTTP Client**: Native Fetch API / Custom REST utility

### Backend (`/server`)
- **Runtime**: Node.js & Express
- **Language**: TypeScript
- **AI Engine**: OpenAI SDK (`gpt-4o-mini`) / Google Gemini API integration
- **Validation**: Zod schema validation
- **Rate Limiting**: `express-rate-limit`
- **External APIs**: Kaggle API (via optional CLI/REST credentials)

---

## 📁 Project Structure

```
DataSetIQ/
├── client/                     # Next.js Frontend Application
│   ├── app/                    # Next.js App Router pages and layout
│   │   ├── globals.css         # Tailwind & global styles
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Main application dashboard
│   ├── components/             # React UI Components
│   │   ├── ProjectInput.tsx    # Search & prompt input bar
│   │   ├── OverviewTab.tsx     # High-level summary & quick stats
│   │   ├── DatasetsTab.tsx     # Curated datasets & live Kaggle search
│   │   ├── AlgorithmsTab.tsx   # Model selection & algorithm comparison
│   │   ├── PreprocessingTab.tsx# Data cleaning & feature engineering guide
│   │   ├── EvaluationTab.tsx   # Metrics & validation strategies
│   │   ├── RoadmapTab.tsx      # Step-by-step checklist
│   │   ├── RecommendationCharts.tsx # Recharts visual dashboards
│   │   └── Tabs.tsx            # Navigation tabs
│   ├── lib/                    # Client helpers & PDF/MD export logic
│   ├── types/                  # Shared TypeScript interfaces
│   ├── package.json
│   └── tsconfig.json
│
├── server/                     # Express Backend API Server
│   ├── src/
│   │   ├── index.ts            # Express app initialization & server setup
│   │   ├── routes/             # API Route Handlers
│   │   │   ├── recommend.ts    # Core recommendation endpoint
│   │   │   ├── kaggle.ts       # Kaggle dataset search endpoint
│   │   │   ├── resume.ts       # AI Resume bullet generator
│   │   │   └── readme.ts       # GitHub README generator endpoint
│   │   ├── schema/             # Zod validation schemas
│   │   ├── services/           # OpenAI / Gemini client & prompt builders
│   │   └── data/               # Offline sample response cache
│   ├── package.json
│   └── tsconfig.json
│
├── .gitignore                  # Root git ignore definitions
├── .env.example                # Combined environment variable documentation
├── DEPLOY.md                   # Production deployment guide (Vercel + Render)
├── LICENSE                     # MIT License
└── README.md                   # Project documentation
```

---

## ⚙️ Environment Variables

### Backend (`server/.env`)
Create a `.env` file in the `server/` directory:

```env
# AI Service API Credentials (Set at least one)
OPENAI_API_KEY=your_openai_api_key_here
# GEMINI_API_KEY=your_gemini_api_key_here

# Server Configuration
PORT=4000
CLIENT_ORIGIN=http://localhost:3000

# Optional Infrastructure (for live Kaggle dataset search)
KAGGLE_USERNAME=your_kaggle_username
KAGGLE_KEY=your_kaggle_api_key
```

### Frontend (`client/.env.local`)
Create a `.env.local` file in the `client/` directory:

```env
# Backend API Base URL
NEXT_PUBLIC_API_URL=http://localhost:4000
```

---

## 🚀 Installation & Local Development

### Prerequisites
- Node.js 18+
- npm 9+ or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/Tarannum2504/DataSetIQ.git
cd DataSetIQ
```

### 2. Install Dependencies

**Install Server Dependencies:**
```bash
cd server
npm install
```

**Install Client Dependencies:**
```bash
cd ../client
npm install
```

### 3. Start Development Servers

**Run Backend Server (Port 4000):**
```bash
cd server
npm run dev
```

**Run Frontend Client (Port 3000):**
```bash
cd client
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Building for Production

To build both services for production deployment:

```bash
# Build Express Server
cd server
npm run build

# Build Next.js Client
cd ../client
npm run build
```

For full deployment instructions (Vercel, Render, Railway), refer to [DEPLOY.md](file:///c:/Users/l/Desktop/Datasetiq/DEPLOY.md).

---

## 🔮 Future Improvements

- 🤝 **HuggingFace & PapersWithCode Integration**: Expand dataset search across HuggingFace Datasets and PapersWithCode benchmarks.
- ⚡ **Multi-Agent Validation**: Implement automated multi-agent critique to evaluate dataset leakage and algorithm suitability.
- 🧪 **Automated Benchmark Code Generation**: Generate runnable Python / Jupyter Notebook starter code for recommended baselines.
- 📤 **Custom Dataset Schema Ingestion**: Allow users to upload CSV sample headers to receive custom preprocessing suggestions.

---

## 📜 License

Distributed under the MIT License. See [`LICENSE`](file:///c:/Users/l/Desktop/Datasetiq/LICENSE) for details.
