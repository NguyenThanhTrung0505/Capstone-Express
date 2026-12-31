import express from "express";
import imageController from "../controllers/image.controller";

const imageRoutes = express.Router();

imageRoutes.get("/", imageController.getImages);
imageRoutes.get("/save", imageController.getSaveImage);
imageRoutes.get("/check-save/:id", imageController.getCheckSaveImage);
imageRoutes.get("/create-images", imageController.getCreateImageById);
imageRoutes.post("/", imageController.uploadImage);
imageRoutes.get("/:id", imageController.getImageById);
imageRoutes.delete("/:id", imageController.deleteImage);

export default imageRoutes;
