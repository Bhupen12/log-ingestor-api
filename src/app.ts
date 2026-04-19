import express from "express";
import { errorHandler } from "@/middleware/error.middleware";
import router from "@/routes";

const app = express();

app.use(express.json());

app.use("/api", router);

app.use(errorHandler);

export default app;
