
import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});


export const createPostSchema = z.object({
  title: z.string().trim().min(1),
  content: z.string().trim().min(1),
  categoryId: z.number().int().positive(),
});

export const createCategorySchema = z.object({
  name: z.string().trim().min(1),
});

export const idParamsSchema = z.object({
  id: z.string().regex(/^[1-9]\d*$/),
});

export const postsQuerySchema = z.object({
  category: z.string().trim().min(1).optional(),
  take: z.string().regex(/^[1-9]\d*$/).optional(),
});

export const categoriesQuerySchema = z.object({
  take: z.string().regex(/^[1-9]\d*$/).optional(),
  skip: z.string().regex(/^(0|[1-9]\d*)$/).optional(),
});

export type RegisterDto = z.infer<typeof registerSchema>;
export type LoginDto = z.infer<typeof loginSchema>;

export type CreatePostDto = z.infer<typeof createPostSchema>;
export type CreateCategoryDto = z.infer<typeof createCategorySchema>;

export type IdParamsDto = z.infer<typeof idParamsSchema>;

export type PostsQueryDto = z.infer<typeof postsQuerySchema>;
export type CategoriesQueryDto = z.infer<typeof categoriesQuerySchema>;
