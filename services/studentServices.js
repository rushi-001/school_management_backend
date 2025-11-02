import { StudentRepository } from "../repositories/studentRepository.js";

export class StudentService {
    constructor() {
        this.studentRepository = new StudentRepository();
    }

    registerStudent = async (newStudentData) => {
        const { email, name, enrollmentNumber, fatherName, motherName, contactNumber, fatherOccupation, motherOccupation, dob, address, gender, age, role, joiningDate } = newStudentData;

        const emailValidationRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailValidationRegex.test(email)) {
            throw new Error("Please fill a valid email address.");
        }

        const [existingStudentWithEmail, existingStudentWithEnrollmentNumber] = await Promise.all([
            this.studentRepository.findByEmail(email),
            this.studentRepository.findByEnrollmentNumber(enrollmentNumber)
        ])

        if (existingStudentWithEnrollmentNumber) {
            throw new Error("Enrollment Number already in use.");
        }

        if (existingStudentWithEmail) {
            throw new Error("Email already in use.");
        }

        return await this.studentRepository.createStudent({
            name,
            email,
            dob,
            phone,
            gender,
            age,
            address,
            role,
            joiningDate,
            enrollmentNumber,
            fatherName,
            motherName,
            contactNumber,
            fatherOccupation,
            motherOccupation,
        });
    }
}