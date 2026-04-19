import { Router } from "express";

import { ingestLog } from "@/controllers/log.controller";

const route = Router();

route.post("/ingest", ingestLog);

export default route;