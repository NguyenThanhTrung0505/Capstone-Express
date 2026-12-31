export const responseSuccess = (
    data = null,
    message = "Success",
    statusCode = 200,
) => {
    return {
        success: true,
        message,
        statusCode,
        data,
    };
};

export const responseError = (
    data = null,
    message = "Error",
    statusCode = 500,
    stack = null,
) => {
    return {
        success: false,
        message,
        statusCode,
        data,
        stack,
    };
};
