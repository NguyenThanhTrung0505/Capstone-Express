import jwt from "jsonwebtoken";
import {
    BadRequestException,
    UnAuthorizedException,
} from "../common/helpers/exception.helper";
import {
    ACCESS_TOKEN_EXPIRES,
    ACCESS_TOKEN_SECRET,
    REFRESH_TOKEN_EXPIRES,
    REFRESH_TOKEN_SECRET,
} from "../common/constant/app.constant";
import ms from "ms";

const tokenService = {
    generateAccessToken: (userId) => {
        if (!userId) {
            throw new Error("User ID is required to generate access token");
        }
        return jwt.sign({ sub: userId }, ACCESS_TOKEN_SECRET, {
            expiresIn: ms(ACCESS_TOKEN_EXPIRES),
        });
    },
    generateRefreshToken: (userId) => {
        if (!userId) {
            throw new Error("User ID is required to generate refresh token");
        }
        return jwt.sign({ sub: userId }, REFRESH_TOKEN_SECRET, {
            expiresIn: ms(REFRESH_TOKEN_EXPIRES),
        });
    },

    verifyAccessToken: (accessToken) => {
        if (!accessToken) throw new BadRequestException("Không có accessToken");
        return jwt.verify(accessToken, ACCESS_TOKEN_SECRET);
    },

    verifyRefreshToken: (refreshToken) => {
        try {
            if (!refreshToken)
                throw new BadRequestException("Không có refreshToken");
            return jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);
        } catch (error) {
            throw new UnAuthorizedException("Vui lòng đăng nhập lại");
        }
    },
};

export default tokenService;
