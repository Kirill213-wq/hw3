import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../errors/apierror.js";
import type { Service } from "../../services/category.types.js";
import type {
  CategoriesQuery,
  CreateCategoryRequest,
} from "../dto/category/requests.js";

export function createCategoryHandlers(categoryService: Service) {
  return {
    async getCategories(
      req: Request<unknown, unknown, unknown, CategoriesQuery>,
      res: Response,
      next: NextFunction,
    ) {
      try {
        const { take, skip } = req.query;
        const categories = await categoryService.getCategories(take, skip);
        return res.status(200).json(categories);
      } catch (error) {
        next(error);
      }
    },

    async getCategoryById(
      req: Request<{ id: string }>,
      res: Response,
      next: NextFunction,
    ) {
      try {
        const category = await categoryService.getCategoryById(
          Number(req.params.id),
        );

        if (!category) {
          throw new AppError(404, "Category not found");
        }

        return res.status(200).json(category);
      } catch (error) {
        next(error);
      }
    },

    async createCategory(
      req: Request<unknown, unknown, CreateCategoryRequest>,
      res: Response,
      next: NextFunction,
    ) {
      try {
        const category = await categoryService.createCategory({
          name: req.body.name,
        });

        return res.status(201).json(category);
      } catch (error) {
        next(error);
      }
    },
  };
}
