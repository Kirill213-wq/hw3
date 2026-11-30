
import type { RequestHandler } from "express";
import { Router } from "express";
import type { createAuthHandlers } from "../handlers/user.js";
import { validate } from "../middleware/validate.js";
import {
  loginSchema,
  registerSchema,
} from "../../validation/schemas.js";

export function createAuthRouter(
  handlers: ReturnType<typeof createAuthHandlers>,
  requireAuth: RequestHandler,
) {
  const router = Router();

  router.post(
    "/register",
    validate(registerSchema, "body"),
    handlers.register,
  );

  router.post(
    "/login",
    validate(loginSchema, "body"),
    handlers.login,
  );

  router.post("/refresh", handlers.refresh);

  router.get("/me", requireAuth, handlers.me);

  router.post("/logout", handlers.logout);

  return router;
}
