import { StudentService } from "../services/studentServices.js";

export class StudentController {
    constructor() {
        this.studentService = new StudentService();
    }

    handleStudentRegister = async (req, res) => {
        try {
            const newStudentData = req.body;
            console.log(newStudentData);
            await this.studentService.registerStudent(newStudentData);
            res.status(200).json({
                message: "Student registered successfully",
                success: true,
            });
        } catch (error) {
            res
                .status(400)
                .json({
                    message: "User registration failed",
                    error: error.message,
                    success: false,
                });
        }
    }
}