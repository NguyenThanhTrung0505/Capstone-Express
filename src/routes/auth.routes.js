import express from "express";
import userController from "../controllers/auth.controller";

const authRoutes = express.Router();
authRoutes.post("/register", userController.register);
authRoutes.post("/login", userController.login);

export default authRoutes;
