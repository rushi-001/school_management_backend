import express from "express";
import { StudentController } from "../controller/studentController.js";

export class studentRoutes {
    constructor() {
        this.studentController = new StudentController();
        this.router = express.Router();
        this.initializeRoutes();
    }

    initializeRoutes() {
        this.router.route("/register").post(this.studentController.handleStudentRegister);
    }
}