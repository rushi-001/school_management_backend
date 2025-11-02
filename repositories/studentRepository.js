import Student from "../model/studentModel.js";

export class StudentRepository {
    findByEmail = async (studentEmail) => {
        return await Student.findOne({
            "parentDetails.email": studentEmail,
        });
    }

    findByEnrollmentNumber = async (enrollmentNumber) => {
        return await Student.findOne({
            enrollmentNumber: enrollmentNumber,
        });
    }

    findById = async (studentId) => {
        return await Student.findById(studentId);
    }

    createStudent = async (studentData) => {
        const studentDataFormatted = {
            ...studentData,
            parentDetails: {
                email: studentData.email,
                fatherName: studentData.fatherName,
                motherName: studentData.motherName,
                contactNumber: studentData.contactNumber,
                fatherOccupation: studentData.fatherOccupation,
                motherOccupation: studentData.motherOccupation,
            }
        }
        const newStudent = new Student(studentDataFormatted);
        return await newStudent.save();
    }

}