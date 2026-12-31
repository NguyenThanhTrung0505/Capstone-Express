import uploadToCloudinary from "../common/config/uploadToCloudinary";
import { BadRequestException } from "../common/helpers/exception.helper";
import { responseSuccess } from "../common/helpers/reponse.helper";
import userService from "../services/user.service";

const userController = {
    getMe: async (req, res, next) => {
        try {
            const user = req.user;
            const data = await userService.getMe(user.id);
            const resData = responseSuccess(data, "Get user successfully", 200);
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },
    updateMe: async (req, res, next) => {
        try {
            const userId = req.user.id;
            const updatedUser = await userService.updateMe(userId, req.body);
            const resData = responseSuccess(
                updatedUser,
                "User updated successfully",
                200,
            );
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },

    uploadAvatar: async (req, res, next) => {
        try {
            if (!req.file) {
                throw new BadRequestException("No file uploaded");
            }
            const result = await uploadToCloudinary(req.file.buffer, "avatars");
            const userId = req.user.id;
            const updatedUser = await userService.updateAvatar(
                userId,
                result.secure_url,
            );
            const resData = responseSuccess(
                updatedUser,
                "Avatar uploaded successfully",
                200,
            );
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },
};

export default userController;
