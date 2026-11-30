import type { RequestHandler } from "express";
import { z } from "zod";

type ValidationTarget = "body" | "params" | "query";

export function validate(
  schema: z.ZodType,
  target: ValidationTarget,
): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return res.status(target === "body" ? 422 : 400).json({
        message: "Validation failed",
        errors,
      });
    }

    if (target === "body") {
      req.body = result.data;
    }

    next();
  };
}
