"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsersTaskStatusCountsService = exports.getTaskPriorityCountsService = exports.getTasksByUserService = exports.getTaskStatusCountsService = exports.deleteTaskService = exports.updateTaskService = exports.getAllTasksService = exports.getUserTasksService = exports.createTaskService = void 0;
const task_model_1 = require("../models/task.model");
const task_repo_1 = require("../data_access/task.repo");
const createTaskService = (data) => {
    return (0, task_repo_1.createTaskRepo)(data);
};
exports.createTaskService = createTaskService;
const getUserTasksService = (userId) => {
    return (0, task_repo_1.getTasksRepo)({ user: userId });
};
exports.getUserTasksService = getUserTasksService;
const getAllTasksService = () => __awaiter(void 0, void 0, void 0, function* () {
    return (0, task_repo_1.getAllTasksRepo)();
});
exports.getAllTasksService = getAllTasksService;
const updateTaskService = (userId, taskId, updateData) => {
    return (0, task_repo_1.updateTaskRepo)(userId, taskId, updateData);
};
exports.updateTaskService = updateTaskService;
const deleteTaskService = (userId, taskId) => __awaiter(void 0, void 0, void 0, function* () {
    return (0, task_repo_1.deleteTaskRepo)(userId, taskId);
});
exports.deleteTaskService = deleteTaskService;
const getTaskStatusCountsService = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        return yield (0, task_repo_1.getTaskStatusCountsRepo)(userId);
    }
    catch (error) {
        throw error;
    }
});
exports.getTaskStatusCountsService = getTaskStatusCountsService;
const getTasksByUserService = (userId) => {
    return task_model_1.Task.find({ user: userId }).populate("user", "name email").exec();
};
exports.getTasksByUserService = getTasksByUserService;
const getTaskPriorityCountsService = () => __awaiter(void 0, void 0, void 0, function* () {
    return (0, task_repo_1.getTaskPriorityCountsRepo)();
});
exports.getTaskPriorityCountsService = getTaskPriorityCountsService;
const getAllUsersTaskStatusCountsService = () => __awaiter(void 0, void 0, void 0, function* () {
    return (0, task_repo_1.getAllUsersTaskStatusCountsRepo)();
});
exports.getAllUsersTaskStatusCountsService = getAllUsersTaskStatusCountsService;
