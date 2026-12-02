import type { NewCategory } from "../domain/category/entity.js";
import type { Repository } from "../domain/category/repository.js";
import { AppError } from "../errors/apierror.js";
import type { Service } from "./category.types.js";

export function createCategoryService(categoryRepository: Repository): Service {
  return {
    async getCategories(take?: number, skip = 0) {
      const categories = await categoryRepository.getAll();
      return categories.slice(
        skip,
        take === undefined ? undefined : skip + take,
      );
    },
    async getCategoryById(id) {
      return await categoryRepository.getById(id);
    },
    async createCategory(data: NewCategory) {
      const existingCategory = await categoryRepository.getByName(data.name);
      if (existingCategory) {
        throw new AppError(409, "Category with this name already exists");
      }
      return await categoryRepository.addCategory(data);
    },
  };
}
