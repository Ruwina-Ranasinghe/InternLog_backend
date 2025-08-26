"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.routes = void 0;
const auth_routes_1 = __importDefault(require("./auth.routes"));
const task_routes_1 = __importDefault(require("./task.routes"));
const user_routes_1 = __importDefault(require("./user.routes"));
const routes = (app) => {
    app.use('/api/auth', auth_routes_1.default);
    app.use('/api/tasks', task_routes_1.default);
    app.use('/api/user', user_routes_1.default);
};
exports.routes = routes;
