import { responseError } from "./reponse.helper";
import jwt from "jsonwebtoken";
import { statusCodes } from "./status-code.helper";

export const appError = (err, req, res, next) => {
    if (err instanceof jwt.JsonWebTokenError) {
        err.statusCode = statusCodes.UNAUTHORIZED;
    }
    if (err instanceof jwt.TokenExpiredError) {
        err.statusCode = statusCodes.FORBIDDEN;
    }
    const resError = responseError(
        err.data || null,
        err?.message,
        err.statusCode || 500,
        err?.stack,
    );
    res.status(resError.statusCode).json(resError);
};
