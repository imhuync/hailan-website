import { z } from "zod";

export const productSchema = z.object({
  id: z.string().min(1).max(80), slug: z.string().regex(/^[a-z0-9-]+$/), sku: z.string().min(2).max(80), name: z.string().min(2).max(200),
  shortDescription: z.string().min(5).max(500), category: z.string().min(1), categoryLabel: z.string().min(1), priceLabel: z.string().min(1),
  availability: z.enum(["Sẵn hàng", "Đặt trước", "Liên hệ"]), isBestSeller: z.boolean(), featuredRank: z.number().int().positive().optional(),
  imagePosition: z.string().default("center"), image: z.string().url().optional().or(z.literal("")), attributes: z.record(z.string(), z.string()),
});

