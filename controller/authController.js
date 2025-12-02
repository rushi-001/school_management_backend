import { AuthService } from "./../services/authServices.js";
import apiResponse from "../utils/apiResponse.js";
import tokenUtils from "../utils/tokenUtils.js";
import { UserServices } from "../services/userServices.js";

export class AuthController {
    constructor() {
        this.authService = new AuthService();
        this.userService = new UserServices();
    }

    // --- Login for [staff, ...] ---
    handleLogin = async (req, res) => {
        try {
            const loginFormData = req.body;
            const { staffData, staffAccessToken, staffRefreshToken } = await this.authService.loginStaff(loginFormData);

            // --- Set refresh token in cookie ---
            res.cookie("refreshToken", staffRefreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });

            // --- Set access token in cookie ---
            res.cookie("accessToken", staffAccessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });

            apiResponse.successResponse(res, 200, {
                staffData,
                accessToken: staffAccessToken,
                refreshToken: staffRefreshToken
            }, "Login successful!");

        } catch (error) {
            apiResponse.errorResponse(res, 401, error.message);
        }
    }

    // --- Admin Login ---
    handleAdminLogin = async (req, res) => {
        try {
            const loginFormData = req.body;
            const { adminData, accessToken, refreshToken } = await this.authService.loginAdmin(loginFormData);

            // ---Set refresh token in cookie---
            res.cookie("refreshToken", refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });

            // ---Set access token in cookie---
            res.cookie("accessToken", accessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });

            apiResponse.successResponse(res, 200, {
                adminData,
                accessToken,
                refreshToken
            }, "Login successful!");
        } catch (error) {
            apiResponse.errorResponse(res, 401, "Login failed.", error.message);
        }
    }

    // ---Validate Refresh Token and generate new Access Token---
    handleRefreshToken = async (req, res) => {
        try {
            const incomingRefreshToken = req.cookies?.refreshToken || req.body?.refreshToken;
            const userId = tokenUtils.verifyRefreshToken(incomingRefreshToken)._id;

            await this.userService.getUserById(userId);

            const accessToken = tokenUtils.generateAccessToken({ _id: userId });

            // Set new access token in cookie
            res.cookie("accessToken", accessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });

            apiResponse.successResponse(res, 200, { "accessToken": accessToken }, "Refresh token validation successful.");
        } catch (error) {
            // Clear access token cookie
            res.clearCookie("accessToken", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });

            // Clear refresh token cookie
            res.clearCookie("refreshToken", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });

            apiResponse.errorResponse(res, 401, "Refresh token validation failed.", error.message);
        }
    }

    // --- Validate Access Token ---
    handleAccessToken = (req, res) => {
        try {

            const accessToken = req.cookies?.accessToken || req.headers?.authorization?.split(" ")[1];

            this.authService.validateAccessToken(
                accessToken
            )

            apiResponse.successResponse(res, 200, null, "Access token validation successful.")

        } catch (error) {
            console.log("handleAccessToken-method-error: ", error)
            apiResponse.errorResponse(res, 401, "Access token validation failed.", error.message)
        }
    }

    // --- Admin Logout ---
    handleAdminLogout = async (req, res) => {
        try {
            // Clear access token cookie
            res.clearCookie("accessToken", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });

            // Clear refresh token cookie
            res.clearCookie("refreshToken", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });

            apiResponse.successResponse(res, 200, null, "Logout successful.");
        } catch (error) {
            apiResponse.errorResponse(res, 401, "Logout failed.", error.message);
        }
    }

}
