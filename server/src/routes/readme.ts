import { Router, Request, Response } from "express";
import { RecommendationSchema } from "../schema/recommendation";
import { generateLLMCompletion } from "../services/openaiClient";

const router = Router();

/**
 * POST /api/generate-readme
 * Generates a full GitHub repository README.md for the recommended project.
 */
router.post("/generate-readme", async (req: Request, res: Response) => {
  const parseResult = RecommendationSchema.safeParse(req.body.recommendation);
  if (!parseResult.success) {
    res.status(400).json({
      message: "Invalid recommendation payload in request body.",
    });
    return;
  }

  const rec = parseResult.data;
  const prompt = `You are an expert open-source Machine Learning developer.

Write a complete, beautifully structured GitHub repository README.md for the following ML project:
- Title: ${rec.projectTitle}
- Problem Type: ${rec.problemType}
- Difficulty: ${rec.difficultyLevel}
- Datasets: ${rec.recommendedDatasets.map((d) => `${d.name} (${d.source})`).join(", ")}
- Algorithms: ${rec.algorithms.join(", ")}
- Preprocessing: ${rec.preprocessingSteps.join(", ")}
- Metrics: ${rec.evaluationMetrics.join(", ")}
- Roadmap: ${rec.roadmap.join("; ")}

Include sections:
1. # Project Title & One-line Summary
2. ## Overview & Problem Formulation
3. ## Tech Stack & Algorithms
4. ## Dataset Setup Instructions
5. ## Project Roadmap Checklist
6. ## License

Return ONLY the raw markdown text. Do not wrap in markdown code blocks or outer JSON.`;

  try {
    const readmeText = await generateLLMCompletion(prompt, false);
    res.status(200).json({ readme: readmeText });
  } catch (error) {
    console.warn("GitHub README generation failed or rate limited. Returning fallback README...", error);
    const fallbackReadme = `# 🎯 ${rec.projectTitle}

> **Problem Category:** ${rec.problemType} | **Difficulty:** ${rec.difficultyLevel} | **Est. Duration:** ${rec.estimatedCompletionTime}

## 📌 Overview
An end-to-end machine learning project designed to implement ${rec.projectTitle} using modern data engineering and algorithm pipelines.

## 🛠 Tech Stack & Algorithms
- **Primary Algorithms:** ${rec.algorithms.join(", ")}
- **Evaluation Metrics:** ${rec.evaluationMetrics.join(", ")}

## 📊 Recommended Datasets
${rec.recommendedDatasets.map((d) => `- [${d.name}](${d.url || "#"}) — *${d.source}*`).join("\n")}

## 🧹 Preprocessing & Pipeline
${rec.preprocessingSteps.map((s) => `- ${s}`).join("\n")}

## 🗺 Implementation Roadmap
${rec.roadmap.map((r, i) => `- [ ] Stage ${i + 1}: ${r}`).join("\n")}

## 📄 License
MIT License
`;
    res.status(200).json({ readme: fallbackReadme });
  }
});

export default router;
