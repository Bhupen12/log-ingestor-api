import { Router } from "express";

import healthRouter from "./health.route";
import logRouter from "./log.route";

const router = Router();

router.use(healthRouter);
router.use("/log", logRouter);

export default router;
