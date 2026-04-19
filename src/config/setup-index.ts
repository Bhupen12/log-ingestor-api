import { esClient } from "./elasticsearch";
import { env } from "./env";
import { logger } from "./logger";

export async function setupIndex() {
  const indexExists = await esClient.indices.exists({ index: env.ELASTICSEARCH_INDEX });

  if (indexExists) {
    logger.info(`Index "${env.ELASTICSEARCH_INDEX}" already exists`);
    return;
  }

  await esClient.indices.create({
    index: env.ELASTICSEARCH_INDEX,
    mappings: {
      properties: {
        level: { type: "keyword" },
        message: { type: "text" },
        resourceId: { type: "keyword" },
        timestamp: { type: "date" },
        traceId: { type: "keyword" },
        spanId: { type: "keyword" },
        commit: { type: "keyword" },
        metadata: {
          properties: {
            parentResourceId: { type: "keyword" },
          }
        }
      }
    },
  });

  logger.info(`Index "${env.ELASTICSEARCH_INDEX}" created successfully`);
}