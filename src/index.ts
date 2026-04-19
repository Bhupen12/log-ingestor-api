import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { setupIndex } from "./config/setup-index.js";

async function start() {
  await setupIndex();

  const server = app.listen(env.PORT, () => {
    logger.info(`Server is running on port ${env.PORT}`);
  });

  server.on("error", (err) => {
    logger.error(err);
    process.exit(1);
  });
}

start();
