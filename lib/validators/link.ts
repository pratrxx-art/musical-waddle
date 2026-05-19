import { z } from "zod";

export const createLinkSchema = z.object({
  originalUrl: z.string().url().max(2048),
  customAlias: z.string().regex(/^[a-zA-Z0-9_-]{4,32}$/).optional(),
  expiresAt: z.number().int().positive().optional(),
  password: z.string().min(6).max(64).optional(),
  tags: z.array(z.string().min(1).max(32)).max(10).optional()
});

export type CreateLinkInput = z.infer<typeof createLinkSchema>;
