/** 
* Todo:
*   [Done]: Create logies for the staff 
*   [Done]: Create middleware which checkes the cookies.
*   [Done]: Create staff create API.
*   [Done]: Check if staff login API after Create staff API.
*   []: Add multer for images upload for staff account.
*/

import path from "path";

// ---Libraries Imports---
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

// ---Routes Imports---
import { authRoutes } from "./routes/authRoutes.js";
import { studentRoutes } from "./routes/studentRoutes.js";
import { StaffRoutes } from "./routes/staffRoutes.js";

// ---Middleware Imports---
import authMiddleware from "./middlewares/authMiddlewares.js";

dotenv.config({ path: path.resolve("./config/.env") });

export class Server {
    constructor() {
        this.server = express();
        this.PORT = process.env.PORT || 8484;
        this.middlewares();
        this.routes();
    }

    // ---Middlewares---
    middlewares() {
        this.server.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
        this.server.use(express.json());
    }

    // ---Routes---
    routes() {
        this.server.get("/", (req, res) => res.send("API is running..."));

        this.server.use("/api/v1/auth", new authRoutes().router);
        this.server.use("/api/v1/student", authMiddleware.checkToken, new studentRoutes().router);
        this.server.use('/api/v1/staff', authMiddleware.checkToken, new StaffRoutes().router);
    }

    // ---Connect to MongoDB then Start Server--- 
    async start() {
        console.log(
            "--------------------------------------------------------------------------"
        );
        mongoose
            .connect(process.env.MONGODB_URI)
            .then(() => {
                console.log("Connected to MongoDB");

                this.server.listen(this.PORT, () => {
                    console.log(`Server is running on http://localhost:${this.PORT}`);
                });
            })
            .catch((err) => {
                console.error("Failed to connect to MongoDB: ", err);
            });
    }
}
