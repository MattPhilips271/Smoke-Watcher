import { z } from 'zod';
import { insertSmokingLogSchema, smokingLogs } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  logs: {
    list: {
      method: 'GET' as const,
      path: '/api/logs',
      responses: {
        200: z.array(z.custom<typeof smokingLogs.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/logs',
      input: insertSmokingLogSchema,
      responses: {
        201: z.custom<typeof smokingLogs.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    stats: {
      method: 'GET' as const,
      path: '/api/stats',
      responses: {
        200: z.array(z.object({
          date: z.string(),
          count: z.number(),
          totalCost: z.number(),
        })),
      },
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type SmokingLog = z.infer<typeof api.logs.create.responses[201]>;
export type InsertSmokingLog = z.infer<typeof api.logs.create.input>;
export type StatsResponse = z.infer<typeof api.logs.stats.responses[200]>;
