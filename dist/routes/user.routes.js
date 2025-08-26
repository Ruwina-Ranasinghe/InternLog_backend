"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../middleware/auth.middleware");
const enums_1 = require("../constants/enums");
const user_controller_1 = require("../controllers/user.controller");
const userRouter = (0, express_1.Router)();
userRouter.get('/get-all-user', (0, auth_middleware_1.authMiddleware)(enums_1.Users.ADMIN), user_controller_1.getAllUsers);
exports.default = userRouter;
