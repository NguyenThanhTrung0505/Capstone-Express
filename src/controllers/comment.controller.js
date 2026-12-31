import { responseSuccess } from "../common/helpers/reponse.helper";
import commentService from "../services/comment.service";

const commentController = {
    getByIdImage: async (req, res, next) => {
        try {
            const id = Number(req.params.id);
            const data = await commentService.getByIdImage(id);
            const resData = responseSuccess(data, "Lấy bình luận thành công");
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },

    createComment: async (req, res, next) => {
        try {
            const userId = Number(req.user.id);
            const { comment } = req.body;
            const imageId = Number(req.params.id);
            const data = await commentService.createComment(
                userId,
                imageId,
                comment,
            );
            const resData = responseSuccess(data, "Tạo bình luận thành công");
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },
};

export default commentController;
