import ms from "ms";
import { responseSuccess } from "../common/helpers/reponse.helper";
import authService from "../services/auth.service";

const _setAuthCookie = (res, accessToken, refreshToken) => {
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
    });
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        maxAge: ms(REFRESH_TOKEN_EXPIRES),
    });
};

const userController = {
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
};

export default userController;
