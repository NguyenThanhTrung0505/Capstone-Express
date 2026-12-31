import uploadToCloudinary from "../common/config/uploadToCloudinary";
import { BadRequestException } from "../common/helpers/exception.helper";
import imageRepository from "../repositories/image.repository";

const imageService = {
    getImages: async (limit = 10, offset = 0, name = null) => {
        const data = await imageRepository.getImages(limit, offset, name);
        if (!data) {
            throw new BadRequestException("Không tìm thấy dữ liệu");
        }
        return {
            page: offset + 1,
            pageSize: limit,
            data,
        };
    },
    getImageById: async (id) => {
        if (!id) {
            throw new BadRequestException("Không có id");
        }
        const data = await imageRepository.getImageById(id);
        if (!data) {
            throw new BadRequestException("Không tìm thấy dữ liệu");
        }
        return data;
    },

    getSaveImage: async (userId) => {
        if (!userId) {
            throw new BadRequestException("Không tìm thấy id của người dùng");
        }
        const data = await imageRepository.getSaveImage(userId);
        if (!data) {
            throw new BadRequestException("Chưa có ảnh nào được lưu");
        }
        return data;
    },

    getCheckSaveImageasync: async (userId, imageId) => {
        if (!userId) {
            throw new BadRequestException("Không tìm thấy id của người dùng");
        }
        if (!imageId) {
            throw new BadRequestException("Không tìm thấy ảnh");
        }
        const data = await imageRepository.getCheckSaveImageasync(
            userId,
            imageId,
        );
        if (!data) {
            return false;
        }
        return true;
    },

    getCreateImageById: async (userId) => {
        if (!userId) {
            throw new BadRequestException("Không tìm thấy id của người dùng");
        }
        const data = await imageRepository.getCreateImageById(userId);
        if (!data) {
            throw new BadRequestException("Bạn chưa tạo ảnh nào");
        }
        return data;
    },

    deleteImage: async (userId, imageId) => {
        if (!userId) {
            throw new BadRequestException("Không tìm thấy id của người dùng");
        }
        if (!imageId) {
            throw new BadRequestException("Không tìm thấy ảnh");
        }
        const data = await imageRepository.deleteImage(userId, imageId);
        if (!data) {
            throw new BadRequestException("Không xóa được ảnh");
        }
        return true;
    },

    uploadImage: async (userId, payload, file) => {
        if (!file) {
            throw new BadRequestException("No file uploaded");
        }
        const result = await uploadToCloudinary(file.buffer, "pictures");
        if (!result.secure_url) {
            throw new BadRequestException("Tải ảnh không thành công");
        }
        if (!userId) {
            throw new BadRequestException("Không tìm thấy id của người dùng");
        }
        if (!payload.name) {
            throw new BadRequestException("Bạn chưa cung cấp tên");
        }
        const url = result.secure_url;
        const data = await imageRepository.uploadImage(userId, url, payload);
        if (!data) {
            throw new BadRequestException("Tải ảnh không thành công");
        }
        return data;
    },
};
export default imageService;
