import { Request, Response } from "express";

import { LogSchema } from "@/schemas/log.schema";
import { indexLog } from "@/services/log.sevice";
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