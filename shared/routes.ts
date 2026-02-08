import { z } from 'zod';
import { stakeSchema, claimSchema, userStatsSchema, users, transactions } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  stats: {
    get: {
      method: 'GET' as const,
      path: '/api/stats/:address' as const,
      responses: {
        200: z.object({
          balance: z.string(),
          staked: z.string(),
          rewards: z.string(),
          apy: z.number(),
          tvl: z.string()
        }),
        404: errorSchemas.notFound,
      },
    },
  },
  stake: {
    create: {
      method: 'POST' as const,
      path: '/api/stake' as const,
      input: stakeSchema,
      responses: {
        200: z.object({
          success: z.boolean(),
          txHash: z.string(),
          newStakedAmount: z.string()
        }),
        400: errorSchemas.validation,
      },
    },
  },
  unstake: {
    create: {
      method: 'POST' as const,
      path: '/api/unstake' as const,
      input: stakeSchema,
      responses: {
        200: z.object({
          success: z.boolean(),
          txHash: z.string(),
          newStakedAmount: z.string()
        }),
        400: errorSchemas.validation,
      },
    },
  },
  claim: {
    create: {
      method: 'POST' as const,
      path: '/api/claim' as const,
      input: claimSchema,
      responses: {
        200: z.object({
          success: z.boolean(),
          txHash: z.string(),
          claimedAmount: z.string()
        }),
        400: errorSchemas.validation,
      },
    },
  },
};

export type StatsResponse = z.infer<typeof api.stats.get.responses[200]>;
export type StakeResponse = z.infer<typeof api.stake.create.responses[200]>;
