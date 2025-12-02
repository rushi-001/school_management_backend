import Staff from "../model/staffModel.js";

export class StaffRepository {
    addNewStaff = async (newStaffData) => {
        try {
            return await Staff.create(newStaffData);
        } catch (error) {
            throw new Error(error.message);
        }
    }

    findStaffByEmail = async (staffEmail) => {
        try {
            return await Staff.findOne({ email: staffEmail });
        } catch (error) {
            throw new Error(error.message);
        }
    }

    findStaffById = async (staffId) => {
        try {
            return await Staff.findById(staffId);
        } catch (error) {
            throw new Error(error.message);
        }
    }
} 