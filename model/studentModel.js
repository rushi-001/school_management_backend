import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        enrollmentNumber: {
            type: String,
            unique: true,
            trim: true
        },
        parentDetails: {
            fatherName: {
                type: String,
                trim: true
            },
            motherName: {
                type: String,
                trim: true
            },
            email: {
                type: String,
                required: true,
                unique: true,
                trim: true,
            },
            fatherOccupation: {
                type: String,
                trim: true
            },
            motherOccupation: {
                type: String,
                trim: true
            },
            contactNumber: {
                type: String,
                trim: true
            },
        },
        dob: {
            type: Date
        },
        gender: {
            type: String,
            enum: ["Male", "Female", "Other"],
        },
        age: {
            type: Number,
            trim: true
        },
        address: {
            type: String,
        },
        enrollmentDate: {
            type: Date,
        },

    },
    { timestamps: true, versionKey: false }
);



const Student = mongoose.model("Student", studentSchema);

export default Student;
