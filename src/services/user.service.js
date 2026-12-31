import { BadRequestException } from "../common/helpers/exception.helper";

const userService = {
    getMe: async (userId) => {
        if (!userId) {
            throw new BadRequestException(
                "User ID is required to get user information",
            );
        }
        const user = await authRepository.getUserById(userId);
        if (!user) {
            throw new BadRequestException("User not found");
        }
        delete user.matKhau;
        return user;
    },

    updateMe: async (userId, updateData) => {
        if (!userId) {
            throw new BadRequestException(
                "User ID is required to update user information",
            );
        }
        const updatedUser = await authRepository.updateUserById(
            userId,
            updateData,
        );
        delete updatedUser.matKhau;
        return updatedUser;
    },

    updateAvatar: async (userId, avatarUrl) => {
        if (!userId) {
            throw new BadRequestException(
                "User ID is required to update avatar",
            );
        }
        if (!avatarUrl) {
            throw new BadRequestException("Avatar URL is required");
        }
        const updatedUser = await userRepository.updateAvatar(
            userId,
            avatarUrl,
        );
        delete updatedUser.matKhau;
        return updatedUser;
    },
};

export default userService;
