import express from "express";
import commentController from "../controllers/comment.controller";

const commentRoutes = express.Router();

commentRoutes.get("/:id", commentController.getByIdImage);
commentRoutes.post("/:id", commentController.createComment);

export default commentRoutes;
