import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  niche: z.enum(["health", "wealth", "spiritual"]),
  affiliateNetwork: z.enum(["digistore", "clickbank"]),
  affiliateLink: z.string().url("Must be a valid URL"),
  description: z.string().default(""),
  price: z.number().positive().nullable().default(null),
  commission: z.number().positive().nullable().default(null),
});

export const generateSchema = z.object({
  productId: z.string().min(1),
  platform: z.enum(["pinterest", "reddit"]),
  templateId: z.string().min(1),
  aiEnhance: z.boolean().default(false),
});

export const settingSchema = z.object({
  key: z.string().min(1),
  value: z.string(),
});

export type ProductInput = z.infer<typeof productSchema>;
export type GenerateInput = z.infer<typeof generateSchema>;
