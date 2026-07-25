import { Recommendation } from "@/types/recommendation";

export class RecommendationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RecommendationError";
  }
}

export interface KaggleDataset {
  title: string;
  url: string;
  size: string;
  lastUpdated: string;
}

const getBaseUrl = () => process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

/**
 * Fetch recommendation from Express backend.
 */
export async function getRecommendation(
  projectIdea: string
): Promise<Recommendation> {
  try {
    const response = await fetch(`${getBaseUrl()}/api/recommend`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ projectIdea }),
    });

    if (!response.ok) {
      let errorMessage = "Failed to fetch project recommendation.";
      try {
        const errorData = await response.json();
        if (errorData && errorData.message) {
          errorMessage = errorData.message;
        }
      } catch {
        // Fallback
      }
      throw new RecommendationError(errorMessage);
    }

    const data: Recommendation = await response.json();
    return data;
  } catch (error) {
    if (error instanceof RecommendationError) {
      throw error;
    }
    console.error("Network or API error:", error);
    const targetUrl = getBaseUrl();
    if (targetUrl.includes("localhost")) {
      throw new RecommendationError(
        `Can't reach backend server (${targetUrl}). Please deploy the Express server and set NEXT_PUBLIC_API_URL in Netlify Environment Variables.`
      );
    }
    throw new RecommendationError(
      `Can't reach backend server at ${targetUrl}. Please check if the server is running.`
    );
  }
}

/**
 * Perform optional live Kaggle API dataset search.
 */
export async function searchKaggle(query: string): Promise<KaggleDataset[]> {
  const response = await fetch(
    `${getBaseUrl()}/api/kaggle-search?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    let msg = "Kaggle search service unavailable.";
    try {
      const err = await response.json();
      if (err.message) msg = err.message;
    } catch {}
    throw new Error(msg);
  }

  return response.json();
}

/**
 * Generate 3 resume bullet points from recommendation.
 */
export async function generateResumeBullets(
  recommendation: Recommendation
): Promise<string[]> {
  const response = await fetch(`${getBaseUrl()}/api/resume-bullets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ recommendation }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate resume bullet points.");
  }

  const data = await response.json();
  return data.bullets || [];
}

/**
 * Generate GitHub README.md markdown text from recommendation.
 */
export async function generateReadme(
  recommendation: Recommendation
): Promise<string> {
  const response = await fetch(`${getBaseUrl()}/api/generate-readme`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ recommendation }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate GitHub README.md.");
  }

  const data = await response.json();
  return data.readme || "";
}
