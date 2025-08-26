"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsersService = void 0;
const user_repo_1 = require("../data_access/user.repo");
const getAllUsersService = () => {
    return (0, user_repo_1.getAllUsersRepo)();
};
exports.getAllUsersService = getAllUsersService;
