import { Request, Response } from "express";
import { getHealth } from "@/services/health.service";

export function healthCheck(req: Request, res: Response) {
  const data = getHealth();
  res.json(data);
}
