import z from "zod";

export const createPostSchema = z.object({
  title: z.string().trim().min(1).max(200),
  content: z.string().trim().min(1).max(10000),
  categoryId: z.number().int().positive(),
});

export type CreatePostRequest = z.infer<typeof createPostSchema>;

export const postsQuerySchema = z.object({
  category: z.string().trim().min(1).max(100).optional(),
  take: z.coerce.number().int().positive().optional(),
});

export type PostsQuery = z.infer<typeof postsQuerySchema>;
