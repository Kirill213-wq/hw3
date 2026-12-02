import type { RequestHandler } from "express";
import { Router } from "express";
import { IdParamsSchema } from "../dto/common.js";
import { createPostSchema, postsQuerySchema } from "../dto/post/requests.js";
import type { createPostHandlers } from "../handlers/post.js";
import { validate } from "../middleware/validate.js";

type PostHandlers = ReturnType<typeof createPostHandlers>;

export const createPostRouter = (
  handlers: PostHandlers,
  requireAuth: RequestHandler,
) => {
  const router = Router();

  router.get("/", validate({ query: postsQuerySchema }), handlers.getPosts);
  router.get(
    "/:id",
    validate({ params: IdParamsSchema }),
    handlers.getPostById,
  );
  router.post(
    "/",
    requireAuth,
    validate({ body: createPostSchema }),
    handlers.createPost,
  );

  return router;
};
