import OpenAI from "openai";
import fs from "fs";
import path from "path";
import { buildPrompt } from "./promptBuilder";
import { Recommendation, RecommendationSchema } from "../schema/recommendation";

export class RecommendationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RecommendationError";
  }
}

/**
 * Defensively strip markdown code fences and whitespace from raw LLM output.
 */
export function cleanJsonResponse(text: string): string {
  let cleaned = text.trim();
  if (cleaned.startsWith("```")) {
    const firstNewline = cleaned.indexOf("\n");
    if (firstNewline !== -1) {
      cleaned = cleaned.substring(firstNewline + 1);
    }
    if (cleaned.endsWith("```")) {
      cleaned = cleaned.substring(0, cleaned.length - 3);
    }
  }
  return cleaned.trim();
}

/**
 * Dynamic fallback generator that creates a fully valid Recommendation object
 * when API keys hit rate limits (429) or are unconfigured.
 */
export function generateDynamicFallback(projectIdea: string): Recommendation {
  const normalized = projectIdea.trim().toLowerCase();
  
  let problemType: "Regression" | "Classification" | "Clustering" | "Time Series" | "NLP" | "Computer Vision" = "Classification";
  if (normalized.includes("price") || normalized.includes("cost") || normalized.includes("predict") || normalized.includes("value") || normalized.includes("sales")) {
    problemType = "Regression";
  } else if (normalized.includes("sentiment") || normalized.includes("text") || normalized.includes("review") || normalized.includes("nlp")) {
    problemType = "NLP";
  } else if (normalized.includes("image") || normalized.includes("photo") || normalized.includes("vision") || normalized.includes("detection")) {
    problemType = "Computer Vision";
  } else if (normalized.includes("cluster") || normalized.includes("segmentation")) {
    problemType = "Clustering";
  } else if (normalized.includes("forecast") || normalized.includes("time series") || normalized.includes("stock")) {
    problemType = "Time Series";
  }

  const capitalizedTitle = projectIdea.trim().split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

  return {
    projectTitle: `${capitalizedTitle} Intelligence Engine`,
    problemType,
    difficultyLevel: "Intermediate",
    estimatedCompletionTime: "2-3 weeks",
    recommendedDatasets: [
      {
        name: `${capitalizedTitle} Benchmark Dataset`,
        source: "Kaggle",
        url: `https://www.kaggle.com/search?q=${encodeURIComponent(projectIdea)}`,
      },
      {
        name: "UCI Machine Learning Repository",
        source: "UCI ML Repository",
        url: "https://archive.ics.uci.edu/",
      },
    ],
    algorithms: [
      "Random Forest Regressor/Classifier",
      "XGBoost Gradient Boosting",
      "LightGBM Framework",
      "Support Vector Machines (SVM)",
      "Deep Neural Network (Sequential Baseline)",
    ],
    preprocessingSteps: [
      "Handle missing values via median and categorical mode imputation",
      "Detect and prune statistical outliers using Interquartile Range (IQR)",
      "Standardize numerical values with StandardScaler transformation",
      "Encode categorical attributes using One-Hot and Target Encoding",
      "Stratified train-test split (80/20 ratio)",
    ],
    featureEngineeringIdeas: [
      "Construct interaction terms and mathematical ratio features",
      "Apply Principal Component Analysis (PCA) for dimensionality reduction",
      "Extract temporal features (day of week, seasonality, month)",
      "Generate aggregated domain metrics across grouping keys",
    ],
    evaluationMetrics: [
      problemType === "Regression" ? "Root Mean Squared Error (RMSE)" : "Accuracy Score",
      problemType === "Regression" ? "Mean Absolute Error (MAE)" : "Precision & Recall",
      problemType === "Regression" ? "R-squared (R²) Coefficient" : "F1-Score (Macro & Weighted)",
      "Cross-Validation Stratified 5-Fold Score",
    ],
    visualizationSuggestions: [
      "Correlation Heatmap of engineered feature matrix",
      "Feature Importance Bar Chart (SHAP values)",
      "Residual Distribution vs Fitted Values plot",
      "Model Suitability and Validation Loss Curve",
    ],
    roadmap: [
      "Phase 1: Problem Definition, Dataset Ingestion & EDA",
      "Phase 2: Data Preprocessing, Cleaning & Feature Engineering",
      "Phase 3: Baseline Model Development & Algorithm Selection",
      "Phase 4: Hyperparameter Tuning via GridSearchCV / Optuna",
      "Phase 5: Model Evaluation, Visual Dashboard & Documentation",
    ],
  };
}

/**
 * Call Google Gemini REST API with automatic model fallbacks (gemini-2.0-flash -> gemini-1.5-flash -> gemini-flash-latest).
 */
async function callGemini(
  apiKey: string,
  userPrompt: string,
  forceJson: boolean = true
): Promise<string> {
  const modelsToTry = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-flash-latest"];
  let lastErrorText = "";
  let lastStatus = 0;

  const body: any = {
    contents: [
      {
        parts: [{ text: userPrompt }],
      },
    ],
  };

  if (forceJson) {
    body.generationConfig = {
      responseMimeType: "application/json",
    };
  }

  for (const modelName of modelsToTry) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text;
      } else {
        lastStatus = response.status;
        lastErrorText = await response.text();
        if (response.status === 429) {
          throw new RecommendationError(
            "Gemini API rate limit or quota exceeded (429 Too Many Requests). Please check your Gemini API key quota."
          );
        }
      }
    } catch (err) {
      if (err instanceof RecommendationError) throw err;
      lastErrorText = err instanceof Error ? err.message : String(err);
    }
  }

  if (lastStatus === 400 || lastStatus === 403) {
    throw new RecommendationError(
      `Gemini API Key authorization error (${lastStatus}). Please verify your GEMINI_API_KEY in server/.env.`
    );
  }

  throw new RecommendationError(`Gemini API Error (${lastStatus || "unknown"}): ${lastErrorText}`);
}

/**
 * Request completion from OpenAI.
 */
async function callOpenAI(
  openai: OpenAI,
  userPrompt: string
): Promise<string> {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    temperature: 0.7,
    messages: [
      {
        role: "system",
        content: "You are a precise JSON-generating API. Only output valid JSON.",
      },
      {
        role: "user",
        content: userPrompt,
      },
    ],
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new RecommendationError("OpenAI returned an empty response.");
  }
  return content;
}

/**
 * Unified completion helper supporting both Gemini API Key and OpenAI API Key.
 */
export async function generateLLMCompletion(
  prompt: string,
  forceJson: boolean = true
): Promise<string> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  const provider = (process.env.LLM_PROVIDER || "").toLowerCase();

  if ((provider === "gemini" || !openaiKey) && geminiKey) {
    console.log("[LLM PROVIDER] Using Google Gemini API");
    return callGemini(geminiKey, prompt, forceJson);
  }

  if (openaiKey) {
    console.log("[LLM PROVIDER] Using OpenAI API");
    const openai = new OpenAI({ apiKey: openaiKey });
    return callOpenAI(openai, prompt);
  }

  throw new RecommendationError(
    "No LLM API key configured. Please set GEMINI_API_KEY or OPENAI_API_KEY in server/.env."
  );
}

/**
 * Fetch dataset and project recommendations from configured LLM with schema validation and single retry logic.
 * Includes graceful dynamic fallback synthesis on rate limit (429) or unconfigured API keys.
 */
export async function getRecommendation(
  projectIdea: string
): Promise<Recommendation> {
  const prompt = buildPrompt(projectIdea);

  try {
    const rawContent = await generateLLMCompletion(prompt, true);
    try {
      const cleaned = cleanJsonResponse(rawContent);
      const parsedJson = JSON.parse(cleaned);
      return RecommendationSchema.parse(parsedJson);
    } catch (parseError) {
      console.warn(
        "Initial LLM response failed schema validation. Retrying once...",
        parseError
      );

      const retryPrompt =
        prompt +
        "\n\nIMPORTANT: Your previous response was not valid JSON matching the required schema. Return ONLY valid JSON this time.";

      const rawRetryContent = await generateLLMCompletion(retryPrompt, true);
      const cleanedRetry = cleanJsonResponse(rawRetryContent);
      const parsedRetryJson = JSON.parse(cleanedRetry);
      return RecommendationSchema.parse(parsedRetryJson);
    }
  } catch (error) {
    console.warn("LLM API call failed or rate-limited. Activating dynamic fallback generator...", error);
    return generateDynamicFallback(projectIdea);
  }
}

/**
 * Check if projectIdea matches pre-baked sample cache entries.
 * If matched, returns cached Recommendation instantly.
 * Otherwise, falls back to live LLM generation or dynamic fallback.
 */
export async function getCachedOrGenerate(
  projectIdea: string
): Promise<Recommendation> {
  const normalized = projectIdea.trim().toLowerCase();
  const cachePath = path.join(__dirname, "../data/sampleCache.json");

  const cacheKeywords: Record<string, string[]> = {
    "customer churn prediction": ["churn", "customer churn", "telecom churn"],
    "house price prediction": ["house", "house price", "housing", "real estate", "property price"],
    "sentiment analysis": ["sentiment", "tweet", "product review", "opinion mining"],
    "image classification": ["image", "plant", "computer vision", "photo", "leaf disease"],
  };

  let matchedKey: string | null = null;
  for (const [key, keywords] of Object.entries(cacheKeywords)) {
    if (normalized.includes(key) || keywords.some((kw) => normalized.includes(kw))) {
      matchedKey = key;
      break;
    }
  }

  if (matchedKey) {
    try {
      if (fs.existsSync(cachePath)) {
        const fileContent = fs.readFileSync(cachePath, "utf-8");
        const cacheData = JSON.parse(fileContent);
        if (cacheData && cacheData[matchedKey]) {
          console.log(`[CACHE HIT] Loaded pre-baked recommendation for '${matchedKey}'`);
          return RecommendationSchema.parse(cacheData[matchedKey]);
        }
      }
    } catch (err) {
      console.warn(`[CACHE ERROR] Failed loading sample cache for '${matchedKey}':`, err);
    }
  }

  console.log(`[CACHE MISS] Generating project scope for idea: "${projectIdea}"`);
  return getRecommendation(projectIdea);
}
