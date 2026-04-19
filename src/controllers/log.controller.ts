import { Request, Response } from "express";

import { LogSchema, searchQuerySchema } from "@/schemas/log.schema";
import { indexLog, searchLogs } from "@/services/log.sevice";
import { logger } from "@/config/logger";

export async function ingestLog(req: Request, res: Response) {
  const parsed = LogSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid log data",
      errors: parsed.error.flatten(),
    });
  }

  try {
    await indexLog(parsed.data);

    return res.status(200).json({
      message: "Log ingested successfully",
      data: parsed.data,
    });
  } catch (error) {
    logger.error({ error }, "Failed to index log in Elasticsearch");

    return res.status(500).json({
      message: "Failed to ingest log",
      error: "Internal Server Error",
    });
  }
}

export async function searchLogsHandler(req: Request, res: Response) {
  const parsed = searchQuerySchema.safeParse(req.query);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid search query parameters",
      errors: parsed.error.flatten(),
    });
  }

  try {
    const results = await searchLogs(parsed.data);

    return res.status(200).json({
      message: "Logs retrieved successfully",
      data: results,
    });
  } catch (error) {
    logger.error({ error }, "Failed to search logs in Elasticsearch");

    return res.status(500).json({
      message: "Failed to search logs",
      error: "Internal Server Error",
    });
  }
}