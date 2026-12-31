import express from "express";
import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import imageRoutes from "./image.routes.js";
import commentRoutes from "./comment.routes.js";
import { protectedMiddleware } from "../common/middlewares/auth.middleware.js";

const rootRoutes = express.Router();

rootRoutes.use("/auth", authRoutes);

rootRoutes.use(protectedMiddleware);
rootRoutes.use("/users", userRoutes);
rootRoutes.use("/images", imageRoutes);
rootRoutes.use("/comments", commentRoutes);

export default rootRoutes;
