import { z } from 'zod';

export const LogSchema = z.object({
  level: z.enum(['debug', 'info', 'warn', 'error']),
  message: z.string(),
  resourceId: z.string(),
  timestamp: z.string().datetime(),
  traceId: z.string().optional(),
  spanId: z.string().optional(),
  commit: z.string().optional(),
  metadata: z.object({
    parentResourceId: z.string().optional(),
  }).optional(),
});

export type LogInput = z.infer<typeof LogSchema>;