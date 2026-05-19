import { describe, it, expect } from "vitest";
import { z } from "zod";
const linkSchema = z.object({ originalUrl: z.string().url(), userId: z.string().min(1) });
describe("link schema", () => { it("validates", () => { expect(linkSchema.safeParse({ originalUrl: "https://example.com", userId: "u1" }).success).toBe(true); }); });
