import { StaffRepository } from "../repositories/staffRepository.js";

export class StaffServices {
    constructor() {
        this.staffRepository = new StaffRepository();
    }

    addNewStaff = async (newStaffData) => {
        try {
            const {
                name,
                email,
                password,
                contactNumber,
                address,
                salary,
                pastExperianceInYears,
                identityProof,
                photo,
                position,
                dob,
                gender,
                age,
                joiningDate,
                note
            } = newStaffData;

            if (!name || !photo || !email || !dob || !gender || !age || !position || !password || !contactNumber || !address || !salary || !pastExperianceInYears || !identityProof) {
                throw new Error("Provide all required fields.");
            }

            return await this.staffRepository.addNewStaff(newStaffData);
        } catch (error) {
            throw new Error(error.message);
        }

    }

    isStaffExists = async ({ staffEmail, staffId }) => {
        try {
            if (!staffEmail && !staffId) {
                throw new Error("Email or ID must be provided to check staff existence.");
            }

            return await staffEmail ? this.staffRepository.findStaffByEmail(staffEmail) : this.staffRepository.findStaffById(staffId);
        } catch (error) {
            throw new Error(error.message);
        }
    }
} 