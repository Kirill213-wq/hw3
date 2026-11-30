
import type { NextFunction, Request, Response } from "express";
import type { CreateCategoryDto } from "../../validation/schemas.js";
import { AppError } from "../../errors/apierror.js";
import type { Service } from "../../services/category.types.js";

export function createCategoryHandlers(categoryService: Service) {
  return {
    async getCategories(_req: Request, res: Response, next: NextFunction) {
      try {
        const categories = await categoryService.getCategories();
        return res.status(200).json(categories);
      } catch (error) {
        next(error);
      }
    },

    async getCategoryById(req: Request, res: Response, next: NextFunction) {
      try {
        const id = Number(req.params.id);
        const category = await categoryService.getCategoryById(id);

        if (!category) {
          throw new AppError(404, "Category not found");
        }

        return res.status(200).json(category);
      } catch (error) {
        next(error);
      }
    },

    async createCategory(
      req: Request<Record<string, never>, Record<string, never>, CreateCategoryDto>,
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
