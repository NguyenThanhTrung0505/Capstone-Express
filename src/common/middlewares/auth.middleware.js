import authRepository from "../../repositories/auth.repository";
import tokenService from "../../services/token.service";
import { UnAuthorizedException } from "../helpers/exception.helper";

export const protectedMiddleware = async (req, res, next) => {
    const { accessToken } = req.cookies;
    if (!accessToken) {
        throw new UnAuthorizedException("Không có accessToken");
    }
    const decoded = tokenService.verifyAccessToken(accessToken);
    if (!decoded) {
        throw new UnAuthorizedException("AccessToken không hợp lệ");
    }
    const userId = decoded.sub;
    const user = await authRepository.findUserById(userId);
    req.user = { ...user, id: user.nguoiDungId };
    next();
};
