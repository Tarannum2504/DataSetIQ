# DataSetIQ

> Describe your ML project idea, get a complete plan: datasets, algorithms, and a roadmap.

[![Live Demo](https://img.shields.io/badge/Status-Live%20Demo-brightgreen?style=for-the-badge&logo=netlify)](https://datasetiq.netlify.app/)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js%2014-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Backend-Express.js-lightgrey?style=for-the-badge&logo=express)](https://expressjs.com/)
[![OpenAI / Gemini](https://img.shields.io/badge/AI-OpenAI%20%2F%20Gemini-orange?style=for-the-badge&logo=openai)](https://openai.com/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](https://github.com/Tarannum2504/DataSetIQ/pulls)

---

### 🔗 [Live Demo: datasetiq.netlify.app](https://datasetiq.netlify.app/)

---

## Preview

| Main Scope Input | Results & Recommendations | Implementation Roadmap |
| :---: | :---: | :---: |
| ![Main Scope Input](./docs/screenshots/overview.png) | ![Dataset & Algorithm Recommendations](./docs/screenshots/results.png) | ![Implementation Roadmap](./docs/screenshots/roadmap.png) |

> *Note: Place screenshots of the running application inside the `./docs/screenshots/` folder (`overview.png`, `results.png`, `roadmap.png`).*

---

## Features

- 🧠 **AI Project Scoping Engine**: Describe any machine learning project idea in plain English and receive structured, production-ready technical specifications.
- 📊 **Tabbed Project Breakdown**:
  - **Overview**: Executive summary, problem formulation, target metrics, and risk assessment.
  - **Datasets**: Primary dataset recommendations with source links, size estimates, and license details.
  - **Algorithms**: Baseline vs. state-of-the-art model selections with hyperparameter guidelines.
  - **Preprocessing & Features**: Cleaning steps, feature engineering ideas, and data validation rules.
  - **Evaluation & Visualization**: Metric evaluation criteria paired with interactive Recharts visual representations.
  - **Roadmap**: Step-by-step milestone execution phases from dataset collection to deployment.
- 🔍 **Live Kaggle Search Integration**: Query real-time Kaggle dataset listings directly from the interface.
- 📝 **Resume Bullet Generator**: Generate resume-ready bullet points highlighting your ML project scope and engineering impact.
- 📄 **GitHub README Generator**: Instantly compile your project scope into a formatted `README.md` ready for GitHub repository initialization.
- 💾 **Export Support**: Export complete project plans into formatted PDF documents or clean Markdown files.

---

## Tech Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript | Modern server-rendered & client interface |
| **Backend** | Node.js, Express, TypeScript | REST API service for AI synthesis & Kaggle search |
| **LLM / AI** | Google Gemini API / OpenAI API | Structured JSON project scope generation |
| **Styling** | Tailwind CSS, Lucide Icons | Responsive dark-mode dashboard interface |
| **Charts** | Recharts | Dynamic interactive data visualizations |
| **Deployment** | Netlify (Frontend), Render / Railway (Backend) | Decoupled cloud deployment strategy |

---

## Architecture & Monorepo Structure

DataSetIQ is organized as a monorepo containing decoupled client and server applications:

```text
DataSetIQ/
├── client/                  # Next.js 14 Frontend Application
│   ├── app/                 # Next.js App Router (pages & global layout)
│   ├── components/          # Reusable UI tab components & charts
│   ├── lib/                 # API client utilities & PDF/MD exporters
│   └── types/               # TypeScript interfaces & domain models
├── server/                  # Express REST API Server
│   ├── src/
│   │   ├── routes/          # Express API endpoints
│   │   ├── services/        # Gemini/OpenAI API & Kaggle integration logic
│   │   └── schema/          # Zod request/response validation schemas
├── docs/                    # Documentation & screenshot assets
├── DEPLOY.md                # Multi-platform deployment guide
├── netlify.toml             # Netlify deployment configuration
├── package.json             # Root monorepo workspace scripts
└── README.md
```

### Communication Flow
The Next.js client communicates with the Express backend via REST API endpoints (`POST /api/recommend`, `GET /api/kaggle-search`, etc.). Cross-Origin Resource Sharing (CORS) is configured to permit communication between the deployed Netlify frontend and cloud-hosted server.

---

## Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- An API Key for **Google Gemini** or **OpenAI**

### Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Tarannum2504/DataSetIQ.git
   cd DataSetIQ
   ```

2. **Install all dependencies**:
   ```bash
   npm install
   npm --prefix client install
   npm --prefix server install
   ```

3. **Configure Environment Variables**:
   Copy the example environment files for both backend and frontend:

   **Backend (`server/.env`)**:
   ```bash
   cp server/.env.example server/.env
   ```
   *Edit `server/.env` and add your `GEMINI_API_KEY` or `OPENAI_API_KEY`.*

   **Frontend (`client/.env.local`)**:
   ```bash
   cp client/.env.local.example client/.env.local
   ```

4. **Run Development Servers**:
   Start both client and server concurrently with a single command:
   ```bash
   npm run dev
   ```

5. **Open Application**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

| Variable | Target File | Required / Optional | Description |
| :--- | :--- | :--- | :--- |
| `GEMINI_API_KEY` | `server/.env` | Required (or OpenAI) | Google Gemini API key for project scope generation |
| `OPENAI_API_KEY` | `server/.env` | Optional (if Gemini set) | OpenAI API key for alternative LLM provider |
| `PORT` | `server/.env` | Optional | Port for Express server (default: `4000`) |
| `CLIENT_ORIGIN` | `server/.env` | Optional | Allowed CORS origin for backend requests |
| `KAGGLE_USERNAME` | `server/.env` | Optional | Kaggle API username for live Kaggle dataset queries |
| `KAGGLE_KEY` | `server/.env` | Optional | Kaggle API key for live Kaggle dataset queries |
| `NEXT_PUBLIC_API_URL`| `client/.env.local`| Required in production | Express backend URL (default: `http://localhost:4000`) |

---

## Deployment

The project is designed for decoupled deployment:

- **Frontend (`client/`)**: Deployed to **Netlify** using root [`netlify.toml`](./netlify.toml) (Base directory: `client`, Build command: `npm run build`, Publish directory: `.next`).
- **Backend (`server/`)**: Deployed to **Render** or **Railway** (Root directory: `server`, Build command: `npm install && npm run build`, Start command: `npm start`).

For detailed step-by-step instructions, see the [`DEPLOY.md`](./DEPLOY.md) guide.

---

## API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/recommend` | Accepts project idea string; returns complete structured recommendation JSON |
| `GET` | `/api/kaggle-search` | Queries Kaggle API for live matching datasets given search string `q` |
| `POST` | `/api/resume-bullets` | Generates 3 resume bullet points from project scope recommendation |
| `POST` | `/api/generate-readme` | Generates a formatted GitHub `README.md` string from project scope |
| `GET` | `/health` | Health check endpoint returning `{ status: "ok" }` |

---

## Roadmap & Future Enhancements

- [ ] **Automated Jupyter Notebook Export**: One-click download of starter `.ipynb` notebooks pre-populated with data loading code.
- [ ] **Interactive Dataset CSV Preview**: Live sample dataset preview for Kaggle search results.
- [ ] **Model Compute Cost Estimator**: Estimate GPU/CPU training time and cloud compute costs based on selected model architecture.
- [ ] **Multi-Agent Comparative Scoping**: Compare two alternative ML approaches side-by-side (e.g. Classical ML vs. Deep Learning).

---

## License

This project is licensed under the MIT License — see the [LICENSE](./LICENSE) file for details.

---

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [Issues page](https://github.com/Tarannum2504/DataSetIQ/issues).
