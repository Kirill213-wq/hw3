
import type { RequestHandler } from "express";
import { Router } from "express";
import type { createPostHandlers } from "../handlers/post.js";
import { validate } from "../middleware/validate.js";
import {
  createPostSchema,
  idParamsSchema,
  postsQuerySchema,
} from "../../validation/schemas.js";

type PostHandlers = ReturnType<typeof createPostHandlers>;

export const createPostRouter = (
  postHandler: PostHandlers,
  requireAuth: RequestHandler,
) => {
  const router = Router();

  router.get(
    "/",
    validate(postsQuerySchema, "query"),
    postHandler.getPosts,
  );

  router.get(
    "/:id",
    validate(idParamsSchema, "params"),
    postHandler.getPostById,
  );

  router.post(
    "/",
    requireAuth,
    validate(createPostSchema, "body"),
    postHandler.createPost,
  );

  return router;
};
