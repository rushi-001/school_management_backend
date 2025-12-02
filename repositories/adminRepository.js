import Admin from "../model/adminModel.js";

export class AdminRepository {
    findAdminByEmail = (loginFormEmail) => {
        return Admin.findOne({
            email: loginFormEmail,
        });
    };

    findAdminById = (adminId) => {
        return Admin.findById(adminId);
    }

    getAdminRefreshToken = (adminId) => {
        return Admin.findById(adminId).select("refreshToken");
    }
}

