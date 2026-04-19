import express from "express";
import { pinoHttp } from "pino-http";

import { logger } from "@/config/logger";
import { errorHandler } from "@/middleware/error.middleware";
import router from "@/routes";

const app = express();

app.use(express.json());

app.use(pinoHttp({ logger }))

app.use("/api", router);

app.use(errorHandler);

export default app;
