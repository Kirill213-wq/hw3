import type { Repository as CategoryRepository } from "../domain/category/repository.js";
import type { NewPost } from "../domain/post/entity.js";
import type { Repository } from "../domain/post/repository.js";
import { AppError } from "../errors/apierror.js";
import type { Service } from "./post.types.js";

export function createPostService(
  postRepository: Repository,
  categoryRepository: CategoryRepository,
): Service {
  return {
    async getPosts(category?: string, take?: number) {
      return await postRepository.getAll(category, take);
    },

    async getPostById(id: number) {
      return await postRepository.getById(id);
    },

    async createPost(data: NewPost) {
      const category = await categoryRepository.getById(data.categoryId);

      if (!category) {
        throw new AppError(404, "Category not found");
      }

      return await postRepository.addPost(data);
    },
  };
}
