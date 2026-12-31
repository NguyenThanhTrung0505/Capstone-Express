import express from "express";
import authController from "../controllers/auth.controller";
import { protectedMiddleware } from "../common/middlewares/auth.middleware";

const authRoutes = express.Router();
authRoutes.post("/register", authController.register);
authRoutes.post("/login", authController.login);
authRoutes.post(
    "/change-password",
    protectedMiddleware,
    authController.changePassword,
);
authRoutes.post("/refresh-token", authController.refreshToken);

export default authRoutes;
