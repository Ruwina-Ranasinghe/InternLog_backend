"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsersRepo = exports.createUserRepo = exports.findOneUserRepo = void 0;
const user_model_1 = require("../models/user.model");
const findOneUserRepo = (filters) => {
    return user_model_1.User.findOne(filters).exec();
};
exports.findOneUserRepo = findOneUserRepo;
const createUserRepo = (data) => {
    return new user_model_1.User(data).save();
};
exports.createUserRepo = createUserRepo;
const getAllUsersRepo = () => {
    return user_model_1.User.find({ isAdmin: false }, "name email role").exec();
};
exports.getAllUsersRepo = getAllUsersRepo;
