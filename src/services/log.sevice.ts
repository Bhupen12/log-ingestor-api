import { esClient } from "@/config/elasticsearch";
import { env } from "@/config/env";
import { LogInput } from "@/schemas/log.schema";

export async function indexLog(log: LogInput) {
  return esClient.index({
    index: env.ELASTICSEARCH_INDEX,
    document: log,
  });
}