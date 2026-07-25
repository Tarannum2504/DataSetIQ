export interface DatasetSuggestion {
  name: string;
  source: string;
  url: string | null;
}

export type ProblemType =
  | "Regression"
  | "Classification"
  | "Clustering"
  | "Time Series"
  | "NLP"
  | "Computer Vision";

export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Recommendation {
  projectTitle: string;
  problemType: ProblemType;
  difficultyLevel: DifficultyLevel;
  estimatedCompletionTime: string;
  recommendedDatasets: DatasetSuggestion[];
  algorithms: string[];
  preprocessingSteps: string[];
  featureEngineeringIdeas: string[];
  evaluationMetrics: string[];
  visualizationSuggestions: string[];
  roadmap: string[];
}
