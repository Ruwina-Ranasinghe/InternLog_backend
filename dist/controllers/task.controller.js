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
exports.getAllUsersTaskStatusCounts = exports.getTaskPriorityCounts = exports.getUserTasksByAdmin = exports.getTaskStatusCounts = exports.deleteTask = exports.updateTask = exports.getAllTasks = exports.getUserTasks = exports.createTask = void 0;
const task_service_1 = require("../services/task.service");
const messages_1 = require("../constants/messages");
const createTask = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        console.log(messages_1.InfoMessages.TASK_CREATION_STARTED);
        const attachments = req.files || [];
        const attachmentData = attachments.map(file => `/uploads/${file.filename}`);
        const data = yield (0, task_service_1.createTaskService)(Object.assign(Object.assign({}, req.body), { user: (_a = req.user) === null || _a === void 0 ? void 0 : _a.id, attachments: attachmentData }));
        console.log(messages_1.InfoMessages.TASK_CREATION_SUCCESSFUL);
        res.send(data);
    }
    catch (e) {
        next(e);
    }
});
exports.createTask = createTask;
const getUserTasks = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(messages_1.InfoMessages.TASK_FETCHING_STARTED);
        const data = yield (0, task_service_1.getUserTasksService)(req.user.id);
        console.log(messages_1.InfoMessages.TASK_FETCHING_SUCCESSFUL);
        res.send(data);
    }
    catch (e) {
        next(e);
    }
});
exports.getUserTasks = getUserTasks;
const getAllTasks = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(messages_1.InfoMessages.TASK_FETCHING_STARTED_BY_ADMIN);
        const data = yield (0, task_service_1.getAllTasksService)();
        console.log(messages_1.InfoMessages.TASK_FETCHING_SUCCESSFUL_BY_ADMIN);
        res.send(data);
    }
    catch (e) {
        next(e);
    }
});
exports.getAllTasks = getAllTasks;
const updateTask = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(messages_1.InfoMessages.TASK_UPDATING_STARTED);
        const newFiles = req.files || [];
        const newAttachments = newFiles.map(file => `/uploads/${file.filename}`);
        let existingAttachments = [];
        if (req.body.existingAttachments) {
            if (Array.isArray(req.body.existingAttachments)) {
                existingAttachments = req.body.existingAttachments;
            }
            else {
                existingAttachments = [req.body.existingAttachments];
            }
        }
        const finalAttachments = [...existingAttachments, ...newAttachments];
        const updateData = {
            task_name: req.body.task_name,
            description: req.body.description,
            status: req.body.status,
            priority: req.body.priority,
            dueDate: req.body.dueDate,
            attachments: finalAttachments
        };
        const data = yield (0, task_service_1.updateTaskService)(req.user.id, req.params.id, updateData);
        if (!data) {
            return res.status(messages_1.HttpCodes.NOT_FOUND).json({
                message: messages_1.ErrorMessages.TASK_NOT_FOUND,
            });
        }
        console.log(messages_1.InfoMessages.TASK_UPDATED);
        res.send(data);
    }
    catch (e) {
        next(e);
    }
});
exports.updateTask = updateTask;
const deleteTask = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(messages_1.InfoMessages.TASK_DELETING_STARTED);
        const data = yield (0, task_service_1.deleteTaskService)(req.user.id, req.params.id);
        if (!data) {
            return res.status(messages_1.HttpCodes.NOT_FOUND).json({
                message: messages_1.ErrorMessages.TASK_NOT_FOUND
            });
        }
        res.json({ message: messages_1.InfoMessages.TASK_DELETE_SUCCESSFUL });
    }
    catch (e) {
        next(e);
    }
});
exports.deleteTask = deleteTask;
const getTaskStatusCounts = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(messages_1.InfoMessages.TASK_STATUS_FETCHING_STARTED);
        if (!req.user || !req.user.id) {
            return res.status(messages_1.HttpCodes.UNAUTHORIZED).json({
                success: false,
                message: "User authentication required"
            });
        }
        const counts = yield (0, task_service_1.getTaskStatusCountsService)(req.user.id);
        console.log(messages_1.InfoMessages.TASK_STATUS_FETCHED);
        res.status(messages_1.HttpCodes.OK).json({
            success: true,
            data: counts,
            message: "Task status counts fetched successfully"
        });
    }
    catch (error) {
        console.error("Error fetching task status counts:", error);
        next(error);
    }
});
exports.getTaskStatusCounts = getTaskStatusCounts;
const getUserTasksByAdmin = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(messages_1.InfoMessages.TASK_FETCHING_STARTED_BY_ADMIN);
        console.log("User ID received:", req.params.id);
        const data = yield (0, task_service_1.getTasksByUserService)(req.params.id);
        console.log("Tasks fetched:", data);
        console.log(messages_1.InfoMessages.TASK_FETCHING_SUCCESSFUL_BY_ADMIN);
        res.send(data);
    }
    catch (e) {
        next(e);
    }
});
exports.getUserTasksByAdmin = getUserTasksByAdmin;
const getTaskPriorityCounts = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(messages_1.InfoMessages.PRIORITY_COUNTS_FETCHING_STARTED);
        const data = yield (0, task_service_1.getTaskPriorityCountsService)();
        console.log(messages_1.InfoMessages.PRIORITY_COUNTS_FETCHING_SUCCESS);
        res.send({ data });
    }
    catch (e) {
        next(e);
    }
});
exports.getTaskPriorityCounts = getTaskPriorityCounts;
const getAllUsersTaskStatusCounts = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(messages_1.InfoMessages.ALL_USERS_STATUS_COUNTS_FETCHING_STARTED);
        const data = yield (0, task_service_1.getAllUsersTaskStatusCountsService)();
        console.log(messages_1.InfoMessages.ALL_USERS_STATUS_COUNTS_FETCHING_SUCCESS);
        res.send({ data });
    }
    catch (e) {
        next(e);
    }
});
exports.getAllUsersTaskStatusCounts = getAllUsersTaskStatusCounts;
