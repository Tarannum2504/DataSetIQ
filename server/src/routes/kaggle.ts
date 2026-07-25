import { Router, Request, Response } from "express";
import { z } from "zod";

const router = Router();

export interface KaggleDataset {
  title: string;
  url: string;
  size: string;
  lastUpdated: string;
}

const QuerySchema = z.object({
  q: z.string().trim().min(1, "Search query is required"),
});

/**
 * Format bytes into human-readable string (e.g. 15.4 MB)
 */
function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "N/A";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

/**
 * GET /api/kaggle-search?q=<query>
 * Searches public Kaggle datasets using Kaggle REST API v1.
 * Supports both KAGGLE_API_TOKEN (Bearer) and legacy KAGGLE_USERNAME + KAGGLE_KEY (Basic Auth).
 */
router.get("/kaggle-search", async (req: Request, res: Response) => {
  const apiToken = process.env.KAGGLE_API_TOKEN;
  const username = process.env.KAGGLE_USERNAME;
  const key = process.env.KAGGLE_KEY;

  if (!apiToken && (!username || !key)) {
    res.status(503).json({
      message: "Kaggle search not configured. Please set KAGGLE_API_TOKEN (or KAGGLE_USERNAME and KAGGLE_KEY) in server/.env.",
    });
    return;
  }

  const parseResult = QuerySchema.safeParse(req.query);
  if (!parseResult.success) {
    res.status(400).json({
      message: parseResult.error.errors[0]?.message || "Invalid search query",
    });
    return;
  }

  const { q } = parseResult.data;

  try {
    let authHeader = "";
    if (apiToken) {
      authHeader = `Bearer ${apiToken}`;
    } else if (username && key) {
      authHeader = "Basic " + Buffer.from(`${username}:${key}`).toString("base64");
    }

    const response = await fetch(
      `https://www.kaggle.com/api/v1/datasets/list?search=${encodeURIComponent(q)}`,
      {
        headers: {
          Authorization: authHeader,
        },
      }
    );

    if (!response.ok) {
      console.error(`Kaggle API returned status ${response.status}`);
      res.status(502).json({ message: `Kaggle API request failed with status ${response.status}` });
      return;
    }

    const rawData = await response.json();
    if (!Array.isArray(rawData)) {
      res.status(200).json([]);
      return;
    }

    const datasets: KaggleDataset[] = rawData.slice(0, 5).map((item: any) => ({
      title: item.title || item.ref || "Untitled Kaggle Dataset",
      url: item.url || (item.ref ? `https://www.kaggle.com/datasets/${item.ref}` : "https://www.kaggle.com/datasets"),
      size: formatBytes(item.totalBytes || 0),
      lastUpdated: item.lastUpdated ? item.lastUpdated.split("T")[0] : "Recently",
    }));

    res.status(200).json(datasets);
  } catch (error) {
    console.error("Error performing Kaggle API search:", error);
    res.status(500).json({ message: "Failed to search Kaggle datasets." });
  }
});

export default router;
