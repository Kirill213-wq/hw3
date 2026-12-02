import z from "zod";

export const createCategorySchema = z.object({
  name: z.string().trim().min(1).max(100),
});

export type CreateCategoryRequest = z.infer<typeof createCategorySchema>;

export const categoriesQuerySchema = z.object({
  take: z.coerce.number().int().positive().optional(),
  skip: z.coerce.number().int().min(0).optional(),
});

export type CategoriesQuery = z.infer<typeof categoriesQuerySchema>;
