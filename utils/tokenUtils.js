import jwt from 'jsonwebtoken'

export default class tokenUtils {
    static generateAccessToken(payload) {
        return jwt.sign({ ...payload, type: "AT" }, process.env.JWT_ACCESS_TOKEN_SECRET, { expiresIn: process.env.JWT_ACCESS_EXPIRES_IN });
    }

    static generateRefreshToken(payload) {
        return jwt.sign({ ...payload, type: "RT" }, process.env.JWT_REFRESH_TOKEN_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN });
    }

    static verifyAccessToken(token) {
        // The verify will throw it's own error if token is invalid or expired
        return jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);
    }

    static verifyRefreshToken(token) {
        // The verify will throw it's own error if token is invalid or expired
        return jwt.verify(token, process.env.JWT_REFRESH_TOKEN_SECRET);
    }
}