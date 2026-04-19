import { Request, Response } from "express";

import { LogSchema } from "@/schemas/log.schema";

export async function ingestLog(req: Request, res: Response) {
  const parsed = LogSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid log data",
      errors: parsed.error.flatten(),
    });
  }

  return res.status(200).json({
    message: "Log ingested successfully",
    data: parsed.data,
  });
}