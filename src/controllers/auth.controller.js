import ms from "ms";
import { responseSuccess } from "../common/helpers/reponse.helper";
import authService from "../services/auth.service";
import { REFRESH_TOKEN_EXPIRES } from "../common/constant/app.constant";

const _setAuthCookie = (res, accessToken, refreshToken) => {
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
    });
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        maxAge: ms(REFRESH_TOKEN_EXPIRES),
    });
};

const authController = {
    register: async (req, res, next) => {
        try {
            const data = await authService.register(req.body);
            const resData = responseSuccess(data, "Register successfully", 201);
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },
    login: async (req, res, next) => {
        try {
            const { userExists, accessToken, refreshToken } =
                await authService.login(req.body);
            _setAuthCookie(res, accessToken, refreshToken);
            const resData = responseSuccess(
                userExists,
                "Login successfully",
                200,
            );
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },
    changePassword: async (req, res, next) => {
        try {
            const { password, newPassword } = req.body;
            const userId = Number(req.user.id);
            await authService.changePassword(password, newPassword, userId);
            const resData = responseSuccess(
                true,
                "Đổi mật khẩu thành công",
                200,
            );
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },
    refreshToken: async (req, res, next) => {
        try {
            const { accessToken, refreshToken } = req.cookies;
            if (!accessToken || !refreshToken) {
                throw new Error("Access token or refresh token is missing");
            }
            const { newAccessToken, newRefreshToken } =
                await authService.refreshToken(refreshToken, accessToken);
            _setAuthCookie(res, newAccessToken, newRefreshToken);
            const resData = responseSuccess(
                true,
                "Tokens refreshed successfully",
                200,
            );
            res.status(resData.statusCode).json(resData);
        } catch (error) {
            next(error);
        }
    },
};

export default authController;
