// NOTE ABOUT CONTROLLER METHODS AND "this" IN JAVASCRIPT
// ------------------------------------------------------
// In JavaScript, normal class methods (methodName() {}) do NOT keep their "this"
// when you pass them as callbacks. 
//
// Example:
// this.router.post("/login", this.authController.handleLogin);
//
// Here we are *passing the function itself*, not calling it on the instance.
// Express will later execute it like:
//
//    handleLogin(req, res)
//
// Since there is no "authController.handleLogin(...)" call,
// the method loses its "this" context and inside the method:
//    this === undefined
//
// This is different from most OOP languages (Java, C#, Python), which automatically
// bind the method to the instance.
//
// To avoid losing "this", the controller uses arrow function class fields:
//
// handleLogin = (req, res) => { ... }
//
// Arrow functions DO NOT have their own "this". They permanently capture the "this"
// of the class instance, so they ALWAYS work when passed to Express routes.
//
// This is why using arrow functions inside controllers is the recommended pattern
// for Node.js + Express OOP-style architecture.


import { AuthController } from "./../controller/authController.js";
import express from "express";

export class authRoutes {
    constructor() {
        this.authController = new AuthController();
        this.router = express.Router();
        this.initializeRoutes();
    }

    initializeRoutes() {
        this.router.route("/adminLogin").post(this.authController.handleAdminLogin);
        this.router.route("/userLogin").post(this.authController.handleLogin);
        this.router.route("/refresh-token").post(this.authController.handleRefreshToken);
        this.router.route("/verify").post(this.authController.handleAccessToken);
        this.router.route("/logout").post(this.authController.handleAdminLogout);
    }
};