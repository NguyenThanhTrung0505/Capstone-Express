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
    refreshToken: async (refreshToken, accessToken) => {
        const decodedAccess = tokenService.verifyAccessToken(accessToken, {
            ignoreExpiration: true,
        });
        const decodedRefresh = tokenService.verifyRefreshToken(refreshToken);
        if (decodedAccess.sub !== decodedRefresh.sub) {
            throw new BadRequestException("Token user mismatch");
        }
        const userExists = await authRepository.findUserById(
            decodedRefresh.sub,
        );
        if (!userExists) {
            throw new BadRequestException("User does not exist");
        }
        const newAccessToken = tokenService.generateAccessToken(
            userExists.nguoiDungId,
        );
        const newRefreshToken = tokenService.generateRefreshToken(
            userExists.nguoiDungId,
        );
        return { newAccessToken, newRefreshToken };
    },
};

export default authService;
