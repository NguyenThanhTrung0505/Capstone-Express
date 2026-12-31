import { paginationValidate } from "../common/helpers/pagination.helper";
import { responseSuccess } from "../common/helpers/reponse.helper";
import imageService from "../services/image.service";

const imageController = {
    getImages: async (req, res, next) => {
        try {
            const { page, pageSize: limit } = paginationValidate(req.query);
            const offset = (page - 1) * limit;
            const name = req.query.name;
            const data = await imageService.getImages(limit, offset, name);
            const resData = responseSuccess(data, "get images success", 200);
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },
    getImageById: async (req, res, next) => {
        try {
            const id = Number(req.params.id);
            const data = await imageService.getImageById(id);
            const resData = responseSuccess(data, "get image success", 200);
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },

    getSaveImage: async (req, res, next) => {
        try {
            const userId = Number(req.user.id);
            const data = await imageService.getSaveImage(userId);
            const resData = responseSuccess(
                data,
                "Lấy hình ảnh đã lưu thành công",
            );
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },

    getCheckSaveImage: async (req, res, next) => {
        try {
            const userId = Number(req.user.id);
            const imageId = Number(req.params.id);
            const data = await imageService.getCheckSaveImageasync(
                userId,
                imageId,
            );
            let resData;
            if (data) {
                resData = responseSuccess(data, "Ảnh đã được lưu");
            } else {
                resData = responseSuccess(data, "Ảnh chưa được lưu");
            }
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },

    getCreateImageById: async (req, res, next) => {
        try {
            const userId = Number(req.user.id);
            const data = await imageService.getCreateImageById(userId);
            const resData = responseSuccess(
                data,
                "Lấy hình ảnh đã tạo thành công",
            );
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },

    deleteImage: async (req, res, next) => {
        try {
            const userId = Number(req.user.id);
            const imageId = Number(req.params.id);
            await imageService.deleteImage(userId, imageId);
            const resData = responseSuccess(null, "Xóa ảnh thành công");
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },

    uploadImage: async (req, res, next) => {
        try {
            const userId = Number(req.user.id);
            const payload = {
                name: req.body.name,
                description: req.body.description,
            };
            const data = await imageService.uploadImage(
                userId,
                payload,
                req.file,
            );
            const resData = responseSuccess(data, "Tạo ảnh thành công", 201);
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },
};

export default imageController;
