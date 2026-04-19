import { Router } from "express";

import { ingestLog, searchLogsHandler } from "@/controllers/log.controller";

const route = Router();

route.post("/ingest", ingestLog);
route.get("/search", searchLogsHandler);

export default route;