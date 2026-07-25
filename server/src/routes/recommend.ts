import { Router, Request, Response } from "express";
import { z } from "zod";
import { getCachedOrGenerate, RecommendationError } from "../services/openaiClient";

const router = Router();

const RequestBodySchema = z.object({
  projectIdea: z
    .string({ required_error: "projectIdea is required" })
    .trim()
    .min(1, "Project idea cannot be empty")
    .max(300, "Project idea must not exceed 300 characters"),
});

/**
 * POST /api/recommend
 * Generates AI-driven dataset and ML project recommendations (checking sample cache first).
 */
router.post("/recommend", async (req: Request, res: Response) => {
  const parseResult = RequestBodySchema.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({
      message: parseResult.error.errors[0]?.message || "Invalid request body.",
    });
    return;
  }

  const { projectIdea } = parseResult.data;

  try {
    const recommendation = await getCachedOrGenerate(projectIdea);
    res.status(200).json(recommendation);
  } catch (error) {
    if (error instanceof RecommendationError) {
      res.status(502).json({ message: error.message });
      return;
    }

    console.error("Unhandled error in /api/recommend route:", error);
    res.status(500).json({ message: "Something went wrong. Please try again." });
  }
});

export default router;
