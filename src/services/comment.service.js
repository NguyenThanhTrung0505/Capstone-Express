import { BadRequestException } from "../common/helpers/exception.helper";
import commentRepository from "../repositories/comment.repository";

const commentService = {
    getByIdImage: async (id) => {
        if (!id) {
            throw new BadRequestException("Không tìm thấy id");
        }
        const data = await commentRepository.getByIdImage(id);
        if (!data) {
            throw new BadRequestException("Không tìm thấy dữ liệu");
        }
        return data;
    },

    createComment: async (userId, imageId, comment) => {
        if (!userId) {
            throw new BadRequestException("Không tìm thấy id");
        }
        if (!imageId) {
            throw new BadRequestException("Không tìm thấy hình ảnh");
        }
        if (!comment) {
            throw new BadRequestException("Bạn chưa nhập bình luận");
        }
        const data = await commentRepository.createComment(
            userId,
            imageId,
            comment,
        );
        if (!data) {
            throw new BadRequestException("Không tạo được bình luận");
        }
        return data;
    },
};

export default commentService;
