import express from "express";
import { StudentController } from "../controller/studentController.js";

export class studentRoutes {
    constructor() {
        this.router = express.Router();
        this.studentController = new StudentController();
        this.initializeRoutes();
    }

    initializeRoutes() {
        this.router.route("/register").post(this.studentController.handleStudentRegister);
    }
}