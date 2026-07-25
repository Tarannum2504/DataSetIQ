import { z } from "zod";

export const DatasetSuggestionSchema = z.object({
  name: z.string(),
  source: z.string(),
  url: z.string().nullable(),
});

export const ProblemTypeSchema = z.enum([
  "Regression",
  "Classification",
  "Clustering",
  "Time Series",
  "NLP",
  "Computer Vision",
]);

export const DifficultyLevelSchema = z.enum([
  "Beginner",
  "Intermediate",
  "Advanced",
]);

export const RecommendationSchema = z.object({
  projectTitle: z.string(),
  problemType: ProblemTypeSchema,
  difficultyLevel: DifficultyLevelSchema,
  estimatedCompletionTime: z.string(),
  recommendedDatasets: z.array(DatasetSuggestionSchema),
  algorithms: z.array(z.string()),
  preprocessingSteps: z.array(z.string()),
  featureEngineeringIdeas: z.array(z.string()),
  evaluationMetrics: z.array(z.string()),
  visualizationSuggestions: z.array(z.string()),
  roadmap: z.array(z.string()),
});

export type Recommendation = z.infer<typeof RecommendationSchema>;
