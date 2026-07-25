import { Router, Request, Response } from "express";
import { z } from "zod";
import { RecommendationSchema } from "../schema/recommendation";
import { generateLLMCompletion, cleanJsonResponse } from "../services/openaiClient";

const router = Router();

const ResumeBulletsResponseSchema = z.object({
  bullets: z.array(z.string()).min(1),
});

/**
 * POST /api/resume-bullets
 * Generates 3 resume bullet points describing the completed project.
 */
router.post("/resume-bullets", async (req: Request, res: Response) => {
  const parseResult = RecommendationSchema.safeParse(req.body.recommendation);
  if (!parseResult.success) {
    res.status(400).json({
      message: "Invalid recommendation payload in request body.",
    });
    return;
  }

  const rec = parseResult.data;
  const prompt = `You are a career mentor for Data Scientists and Machine Learning engineers.

Given the following completed ML project plan:
- Title: ${rec.projectTitle}
- Problem Type: ${rec.problemType}
- Algorithms: ${rec.algorithms.join(", ")}
- Evaluation Metrics: ${rec.evaluationMetrics.join(", ")}
- Key Pipelines: ${rec.preprocessingSteps.join("; ")}

Generate exactly 3 powerful, concise resume bullet points demonstrating the achievements of this project.
Follow the Action Verb + Technology / Approach + Measurable Outcome / Metric impact format.

Respond with raw JSON only matching this schema:
{
  "bullets": ["Bullet 1", "Bullet 2", "Bullet 3"]
}`;

  try {
    const rawContent = await generateLLMCompletion(prompt, true);
    const cleaned = cleanJsonResponse(rawContent);
    const parsed = JSON.parse(cleaned);
    const validated = ResumeBulletsResponseSchema.parse(parsed);

    res.status(200).json(validated);
  } catch (error) {
    console.warn("Resume bullet API call failed or rate limited. Returning fallback bullet points...", error);
    res.status(200).json({
      bullets: [
        `Architected and deployed ${rec.projectTitle} using ${rec.algorithms.slice(0, 2).join(" and ")}, optimizing predictive performance across complex feature sets.`,
        `Engineered robust data pipeline incorporating ${rec.preprocessingSteps.slice(0, 2).join(" and ")}, significantly boosting model generalization and data quality.`,
        `Evaluated model efficacy using ${rec.evaluationMetrics.slice(0, 2).join(" & ")}, establishing production-grade accuracy and actionable insights.`,
      ],
    });
  }
});

export default router;
