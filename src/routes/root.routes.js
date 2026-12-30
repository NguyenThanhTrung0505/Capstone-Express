import express from "express";
import authRoutes from "./auth.routes.js";

const rootRoutes = express.Router();

rootRoutes.use("/auth", authRoutes);
// rootRoutes.use("/users", userRoutes);
// rootRoutes.use("/images", imageRoutes);
// rootRoutes.use("/comments", commentRoutes);

export default rootRoutes;
