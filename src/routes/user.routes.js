import express from "express";
import userController from "../controllers/user.controller";

const userRoutes = express.Router();
userRoutes.get("/me", userController.getMe);
userRoutes.put("/me", userController.updateMe);
userRoutes.post("/upload-avatar", userController.uploadAvatar);

export default userRoutes;
