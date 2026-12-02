import z from "zod";

export interface ValidationIssue {
  path: string;
  message: string;
}

export const IdParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type IdParams = z.infer<typeof IdParamsSchema>;
