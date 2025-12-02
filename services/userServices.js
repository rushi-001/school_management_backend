import { UserRepository } from "../repositories/userRepository.js";

export class UserServices {
    constructor() {
        this.userRepository = new UserRepository()

    }

    getUserById = async (userId) => {
        return await this.userRepository.findUserById(userId)
    }
}