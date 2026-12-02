import { Router } from "express";
import {
  categoriesQuerySchema,
  createCategorySchema,
} from "../dto/category/requests.js";
import { IdParamsSchema } from "../dto/common.js";
import type { createCategoryHandlers } from "../handlers/category.js";
import { validate } from "../middleware/validate.js";

type CategoryHandlers = ReturnType<typeof createCategoryHandlers>;

export function createCategoryRouter(handlers: CategoryHandlers) {
  const router = Router();

  router.get(
    "/",
    validate({ query: categoriesQuerySchema }),
    handlers.getCategories,
  );
  router.get(
    "/:id",
    validate({ params: IdParamsSchema }),
    handlers.getCategoryById,
  );
  router.post(
    "/",
    validate({ body: createCategorySchema }),
    handlers.createCategory,
  );

  return router;
}
