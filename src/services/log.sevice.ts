import { esClient } from "@/config/elasticsearch";
import { env } from "@/config/env";
import { LogInput } from "@/schemas/log.schema";

export async function indexLog(log: LogInput) {
  return esClient.index({
    index: env.ELASTICSEARCH_INDEX,
    document: log,
  });
}

type SearchParams = {
  message?: string;
  level?: string;
  resourseId?: string;
  traceId?: string;
  spanId?: string;
  commit?: string;
  parentResourceId?: string;
  timestampStart?: string;
  timestampEnd?: string;
  from: number;
  size: number;
};

export async function searchLogs(params: SearchParams) {
  const must: Record<string, unknown>[] = [];
  const filter: Record<string, unknown>[] = [];

  if (params.message) {
    must.push({
      match: {
        message: params.message,
      },
    });
  }

  if (params.level) {
    filter.push({
      term: {
        level: params.level,
      },
    });
  }

  if (params.resourseId) {
    filter.push({
      term: {
        resourceId: params.resourseId,
      },
    });
  }

  if (params.traceId) {
    filter.push({
      term: {
        traceId: params.traceId,
      },
    });
  }

  if (params.spanId) {
    filter.push({
      term: {
        spanId: params.spanId,
      },
    });
  }

  if (params.commit) {
    filter.push({
      term: {
        commit: params.commit,
      },
    });
  }

  if (params.parentResourceId) {
    filter.push({
      term: {
        'metadata.parentResourceId': params.parentResourceId,
      },
    });
  }

  if (params.timestampStart || params.timestampEnd) {
    filter.push({
      range: {
        timestamp: {
          ...(params.timestampStart && { gte: params.timestampStart }),
          ...(params.timestampEnd && { lte: params.timestampEnd }),
        },
      },
    });
  }

  const query = {
    bool: {
      must,
      filter,
    },
  };

  const { hits } = await esClient.search({
    index: env.ELASTICSEARCH_INDEX,
    query,
    from: params.from,
    size: params.size,
    sort: [
      {
        timestamp: "desc",
      },
    ],
  });

  const total = typeof hits.total === 'number' ? hits.total : (hits.total?.value ?? 0);
  const logs = hits.hits.map((hit) => hit._source as LogInput);
  
  return {
    total,
    logs,
  };
}