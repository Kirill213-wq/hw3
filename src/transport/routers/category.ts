
import { Router } from "express";
import type { createCategoryHandlers } from "../handlers/category.js";
import { validate } from "../middleware/validate.js";
import {
  categoriesQuerySchema,
  createCategorySchema,
  idParamsSchema,
} from "../../validation/schemas.js";

type CategoryHandlers = ReturnType<typeof createCategoryHandlers>;

export function createCategoryRouter(categoryHandler: CategoryHandlers) {
  const router = Router();

  router.get(
    "/",
    validate(categoriesQuerySchema, "query"),
    categoryHandler.getCategories,
  );

  router.get(
    "/:id",
    validate(idParamsSchema, "params"),
    categoryHandler.getCategoryById,
  );

  router.post(
    "/",
    validate(createCategorySchema, "body"),
    categoryHandler.createCategory,
  );

  return router;
}
