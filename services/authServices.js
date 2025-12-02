import { AdminRepository } from "../repositories/adminRepository.js";
import { UserRepository } from "../repositories/userRepository.js";
import { StaffRepository } from "../repositories/staffRepository.js";
import tokenUtils from "./../utils/tokenUtils.js";

export class AuthService {

    constructor() {
        this.adminRepository = new AdminRepository();
        this.userRepository = new UserRepository();
        this.staffRepository = new StaffRepository();
    }

    // --- Staff Login ---
    loginStaff = async (loginFormData) => {
        console.log("loginFormData: ", loginFormData);
        const { email, password } = loginFormData;

        const existingStaff = await this.staffRepository.findStaffByEmail(email);

        if (!existingStaff) {
            throw new Error("Invalid email or password!");
        }

        const isPasswordValid = await existingStaff.comparePassword(
            password
        );

        if (!isPasswordValid) {
            throw new Error("Invalid email or password!");
        }

        console.log("existingUser", existingStaff);

        // --- Access and Refesh Token for Staff ---
        const { password: _password, __v: _v, ...staffData } = existingStaff.toObject();
        const staffAccessToken = tokenUtils.generateAccessToken({
            _id: staffData._id,
        });
        const staffRefreshToken = tokenUtils.generateRefreshToken({
            _id: staffData._id,
        })

        return { staffData, staffAccessToken, staffRefreshToken };
    }

    // --- Admin login ---
    loginAdmin = async (loginFormData) => {
        // console.log("loginFormData: ", loginFormData);

        const { email, password } = loginFormData;

        let existingAdmin = await this.adminRepository.findAdminByEmail(email);

        if (!existingAdmin) {
            throw new Error("Invalid email or password!");
        }

        const isPasswordValid = await existingAdmin.comparePassword(
            password
        );

        if (!isPasswordValid) {
            throw new Error("Invalid email or password!");
        }

        const { password: _password, refreshToken: _refreshToken, ...adminData } = existingAdmin.toObject();

        const accessToken = tokenUtils.generateAccessToken({
            _id: adminData._id,
        });

        const refreshToken = tokenUtils.generateRefreshToken({
            _id: adminData._id,
        })

        return { adminData, accessToken, refreshToken };
    }

    validateRefreshToken = async (incomingRefreshToken) => {
        if (!incomingRefreshToken) {
            throw new Error("Refresh token is requried!")
        }

        return tokenUtils.verifyRefreshToken(incomingRefreshToken);
    }

    // --- Validating access token ---
    validateAccessToken = (incomingAccessToken) => {
        if (!incomingAccessToken) {
            throw new Error("Access token is required!")
        }

        return tokenUtils.verifyAccessToken(incomingAccessToken);

    }
}

