import type { NextFunction, Request, Response } from "express";
import type { UserService } from "../../services/user.types.js";
import type { LoginRequest, RegisterRequest } from "../dto/auth/requests.js";

const ACCESS_TOKEN_MAX_AGE = 15 * 60 * 1000;
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
};

export function createAuthHandlers(userService: UserService) {
  return {
    async register(
      req: Request<unknown, unknown, RegisterRequest>,
      res: Response,
      next: NextFunction,
    ) {
      try {
        const user = await userService.register(req.body);

        return res.status(201).json(user);
      } catch (error) {
        next(error);
      }
    },

    async login(
      req: Request<unknown, unknown, LoginRequest>,
      res: Response,
      next: NextFunction,
    ) {
      try {
        const tokens = await userService.login(req.body);

        res.cookie("accessToken", tokens.accessToken, {
          ...cookieOptions,
          maxAge: ACCESS_TOKEN_MAX_AGE,
        });

        res.cookie("refreshToken", tokens.refreshToken, {
          ...cookieOptions,
          maxAge: REFRESH_TOKEN_MAX_AGE,
        });

        return res.status(200).json({
          message: "Login successful",
        });
      } catch (error) {
        next(error);
      }
    },

    async refresh(req: Request, res: Response, next: NextFunction) {
      try {
        const refreshToken = req.cookies?.refreshToken;

        if (!refreshToken) {
          return res.status(401).json({
            message: "Refresh token is required",
          });
        }

        const tokens = await userService.refresh(refreshToken);

        res.cookie("accessToken", tokens.accessToken, {
          ...cookieOptions,
          maxAge: ACCESS_TOKEN_MAX_AGE,
        });

        res.cookie("refreshToken", tokens.refreshToken, {
          ...cookieOptions,
          maxAge: REFRESH_TOKEN_MAX_AGE,
        });

        return res.status(200).json({
          message: "Token refreshed successfully",
        });
      } catch (error) {
        next(error);
      }
    },

    async me(req: Request, res: Response, next: NextFunction) {
      try {
        const userId = res.locals.userId;

        if (typeof userId !== "number") {
          return res.status(401).json({
            message: "Unauthorized",
          });
        }

        const user = await userService.me(userId);

        return res.status(200).json(user);
      } catch (error) {
        next(error);
      }
    },

    async logout(req: Request, res: Response, next: NextFunction) {
      try {
        const refreshToken = req.cookies?.refreshToken;

        if (refreshToken) {
          await userService.logout(refreshToken);
        }

        res.clearCookie("accessToken", cookieOptions);
        res.clearCookie("refreshToken", cookieOptions);

        return res.status(200).json({
          message: "Logout successful",
        });
      } catch (error) {
        next(error);
      }
    },
  };
}
