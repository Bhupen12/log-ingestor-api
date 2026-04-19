import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./utils/logger.js";

function start() {
  const server = app.listen(env.PORT, () => {
    logger.info(`Server is running on port ${env.PORT}`);
  });

  server.on("error", (err) => {
    logger.error(err);
    process.exit(1);
  });
}

start();
