/**
 * Prompt Builder Service for DataSetIQ.
 * Constructs LLM prompts to produce structured dataset recommendations.
 */

export function buildPrompt(projectIdea: string): string {
  return `You are an expert Machine Learning mentor helping a student scope a data science / AI project.

The student has proposed the following project idea:
"${projectIdea}"

Your task is to analyze this idea and provide a comprehensive, structured recommendation to guide their project implementation.

Respond with ONLY valid JSON matching this exact JSON schema structure (camelCase keys):
{
  "projectTitle": "Punchy, professional project title distinct from raw input (e.g. input 'predict house prices' -> 'Regional Home Value Predictor')",
  "problemType": "One of: Regression | Classification | Clustering | Time Series | NLP | Computer Vision",
  "difficultyLevel": "One of: Beginner | Intermediate | Advanced",
  "estimatedCompletionTime": "Estimated duration (e.g. '1-2 weeks')",
  "recommendedDatasets": [
    {
      "name": "Dataset Name",
      "source": "Platform hosting dataset (e.g. Kaggle, UCI Machine Learning Repository, Hugging Face)",
      "url": "Direct URL or platform link, or null"
    }
  ],
  "algorithms": ["5-8 recommended ML/DL algorithms suited for this task"],
  "preprocessingSteps": ["5-8 concrete data cleaning/preprocessing steps"],
  "featureEngineeringIdeas": ["5-8 actionable feature engineering concepts"],
  "evaluationMetrics": ["5-8 appropriate evaluation metrics"],
  "visualizationSuggestions": ["5-8 insightful charts or plots for EDA and model evaluation"],
  "roadmap": ["5-7 ordered, step-by-step implementation milestones"]
}

CRITICAL GUIDELINES:
1. "projectTitle" MUST be a punchy, technical project name distinct from the raw user prompt.
2. "problemType" MUST be exactly one of: "Regression", "Classification", "Clustering", "Time Series", "NLP", "Computer Vision".
3. "difficultyLevel" MUST be exactly one of: "Beginner", "Intermediate", "Advanced".
4. Include 2-3 concrete, real-world dataset names (e.g. Kaggle, UCI, IBM sample datasets), not generic placeholders.
5. Include 5-8 items per list field where applicable, and 5-7 ordered steps in the roadmap.
6. Respond with raw JSON only. Do not wrap in markdown code fences. Do not include any explanation.`;
}
