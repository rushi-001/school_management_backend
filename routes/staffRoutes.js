import express from "express";
import { StaffController } from "../controller/staffController.js"

export class StaffRoutes {
    constructor() {
        this.router = express.Router();
        this.staffController = new StaffController();
        this.initializeRoutes();
    }

    initializeRoutes() {
        this.router.route('/create').post(this.staffController.createStaff)
    }
}