import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../errors/apierror.js";
import type { Service } from "../../services/post.types.js";
import type { CreatePostRequest, PostsQuery } from "../dto/post/requests.js";

export function createPostHandlers(postService: Service) {
  return {
    async getPosts(
      req: Request<unknown, unknown, unknown, PostsQuery>,
      res: Response,
      next: NextFunction,
    ) {
      try {
        const { category, take } = req.query;
        const posts = await postService.getPosts(category, take);
        return res.status(200).json(posts);
      } catch (error) {
        next(error);
      }
    },

    async getPostById(
      req: Request<{ id: string }>,
      res: Response,
      next: NextFunction,
    ) {
      try {
        const post = await postService.getPostById(Number(req.params.id));

        if (!post) {
          throw new AppError(404, "Post not found");
        }

        return res.status(200).json(post);
      } catch (error) {
        next(error);
      }
    },

    async createPost(
      req: Request<unknown, unknown, CreatePostRequest>,
      res: Response,
      next: NextFunction,
    ) {
      try {
        const authorId = res.locals.userId;

        if (typeof authorId !== "number") {
          throw new AppError(401, "Unauthorized");
        }

        const newPost = await postService.createPost({
          ...req.body,
          authorId,
        });

        return res.status(201).json(newPost);
      } catch (error) {
        next(error);
      }
    },
  };
}
