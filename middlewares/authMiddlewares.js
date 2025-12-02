import apiResponse from "../utils/apiResponse.js"
import tokenUtils from "../utils/tokenUtils.js"

export default class authMiddleware {
    // --- Middleware to verify access tokens ---
    static checkToken = (req, res, next) => {
        try {
            const accessToken = req.cookies?.accessToken || req.headers?.authorization?.split(" ")[1];

            if (!accessToken) {
                return apiResponse.errorResponse(res, 401, "Access token is missing.")
            }

            const decodedToken = tokenUtils.verifyAccessToken(accessToken)
            req.user = decodedToken;

            next()
        } catch (error) {
            if (error.name === "TokenExpiredError") {
                return apiResponse.errorResponse(res, 401, "Access token expired.", error.name);
            }
            return apiResponse.errorResponse(res, 401, "Invalid access token.", error.name);
        }
    }
}