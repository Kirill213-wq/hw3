import type { RequestHandler } from "express";
import { Router } from "express";
import { loginSchema, registerSchema } from "../dto/auth/requests.js";
import type { createAuthHandlers } from "../handlers/user.js";
import { validate } from "../middleware/validate.js";

export function createAuthRouter(
  handlers: ReturnType<typeof createAuthHandlers>,
  requireAuth: RequestHandler,
) {
  const router = Router();

  router.post(
    "/register",
    validate({ body: registerSchema }),
    handlers.register,
  );
  router.post("/login", validate({ body: loginSchema }), handlers.login);

  router.post("/refresh", handlers.refresh);
  router.get("/me", requireAuth, handlers.me);
  router.post("/logout", handlers.logout);

  return router;
}
