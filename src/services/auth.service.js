import { BadRequestException } from "../common/helpers/exception.helper";
import authRepository from "../repositories/auth.repository";
import bcrypt from "bcrypt";

const authService = {
    register: async (userData) => {
        const userExists = await authRepository.UserExists(userData.email);
        if (userExists) {
            throw new BadRequestException("User already exists");
        }
        const passwordHashed = bcrypt.hashSync(userData.password, 10);
        userData.password = passwordHashed;
        const user = await authRepository.register(userData);
        delete user.matKhau;
        return user;
    },
    login: async (loginData) => {
        const userExists = await authRepository.UserExists(loginData.email);
        if (!userExists) {
            throw new BadRequestException("User does not exist");
        }
        const isPasswordValid = bcrypt.compareSync(
            loginData.password,
            userExists.matKhau,
        );
        if (!isPasswordValid) {
            throw new BadRequestException("Invalid password");
        }
        const accessToken = tokenService.generateAccessToken(
            userExists.nguoiDungId,
        );
        const refreshToken = tokenService.generateRefreshToken(
            userExists.nguoiDungId,
        );
        delete userExists.matKhau;
        return { userExists, accessToken, refreshToken };
    },
};

export default authService;
