import express from "express";
import userController from "../controllers/user.controller";
import upload from "../common/middlewares/upload.middleware";

const userRoutes = express.Router();
userRoutes.get("/me", userController.getMe);
userRoutes.put("/me", userController.updateMe);
userRoutes.post(
    "/upload-avatar",
    upload.single("file"),
    userController.uploadAvatar,
);

export default userRoutes;
