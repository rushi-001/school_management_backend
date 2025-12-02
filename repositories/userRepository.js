import Admin from "../model/adminModel.js";
import Staff from "../model/staffModel.js"

// --- Getting the user data with it's Id ---
export class UserRepository {
    // --- Find [admin, staff, ...] by it's _id ---
    findUserById = async (userId) => {
        const [adminData, staffData] = await Promise.all([
            Admin.findById(userId).lean(),
            Staff.findById(userId).lean()
        ]);


        if (!adminData && !staffData) {
            throw new Error(`User was not found with given id: ${userId}`)
        }

        return adminData || staffData;
    }

    // --- Find [admin, staff, ...] by it's email ---
    findUserByEmail = async (userEmail) => {
        const [adminData, staffData] = await Promise.all([
            Admin.findOne({
                email: userEmail
            }),
            Staff.findOne({
                email: userEmail
            }),
        ])

        if (!adminData && !staffData) {
            throw new Error(`User was not found with given email: ${userEmail}`)
        }

        return adminData || staffData;
    }
} 