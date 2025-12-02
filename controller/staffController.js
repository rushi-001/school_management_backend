import { StaffServices } from "../services/staffServices.js";
import apiResponse from "../utils/apiResponse.js";

export class StaffController {
    constructor() {
        this.staffServices = new StaffServices()
    }

    createStaff = async (req, res) => {
        const newStaffData = req.body;

        try {
            const isStaffExists = await this.staffServices.isStaffExists({ staffEmail: newStaffData.email });

            if (isStaffExists) {
                return apiResponse.errorResponse(res, 400, "Email in use.", "Staff with this email already exists.");
            }

            const isStaffCreated = await this.staffServices.addNewStaff(newStaffData);

            apiResponse.successResponse(res, 201, { staffData: isStaffCreated }, "New Staff added.")

        } catch (error) {
            apiResponse.errorResponse(res, 500, "Something went wrong while adding staff.", error.message);
        }
    }
}