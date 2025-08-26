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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsersTaskStatusCountsRepo = exports.getTaskPriorityCountsRepo = exports.getTaskStatusCountsRepo = exports.deleteTaskRepo = exports.updateTaskRepo = exports.getAllTasksRepo = exports.getTasksRepo = exports.createTaskRepo = void 0;
const task_model_1 = require("../models/task.model");
const mongoose_1 = __importDefault(require("mongoose"));
const createTaskRepo = (data) => {
    return new task_model_1.Task(data).save();
};
exports.createTaskRepo = createTaskRepo;
const getTasksRepo = (filters) => {
    return task_model_1.Task.find(filters)
        .populate("user", "name email")
        .exec();
};
exports.getTasksRepo = getTasksRepo;
const getAllTasksRepo = () => {
    return task_model_1.Task.find({}).populate("user", "name email").exec();
};
exports.getAllTasksRepo = getAllTasksRepo;
const updateTaskRepo = (userId, taskId, updateData) => {
    return task_model_1.Task.findOneAndUpdate({ _id: taskId, user: userId }, updateData, { new: true } //only pass new one
    ).exec();
};
exports.updateTaskRepo = updateTaskRepo;
const deleteTaskRepo = (userId, taskId) => {
    return task_model_1.Task.findOneAndDelete({ _id: taskId, user: userId }).exec();
};
exports.deleteTaskRepo = deleteTaskRepo;
const getTaskStatusCountsRepo = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const rawCounts = yield task_model_1.Task.aggregate([
            { $match: { user: new mongoose_1.default.Types.ObjectId(userId) } },
            { $group: { _id: "$status", count: { $sum: 1 } } },
        ]);
        const counts = {
            completed: 0,
            inProgress: 0,
            todo: 0
        };
        rawCounts.forEach((item) => {
            if (item._id === "completed")
                counts.completed = item.count;
            if (item._id === "in-progress")
                counts.inProgress = item.count;
            if (item._id === "todo")
                counts.todo = item.count;
        });
        return counts;
    }
    catch (error) {
        throw new Error(`Failed to fetch task status counts:`);
    }
});
exports.getTaskStatusCountsRepo = getTaskStatusCountsRepo;
const getTaskPriorityCountsRepo = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log("Fetching priority counts from DB...");
        const results = yield task_model_1.Task.aggregate([
            {
                $match: { priority: { $exists: true, $ne: null } }
            },
            {
                $group: {
                    _id: "$priority",
                    count: { $sum: 1 }
                }
            }
        ]);
        console.log("Raw counts from DB:", results);
        const counts = {
            High: 0,
            Medium: 0,
            Low: 0
        };
        results.forEach(item => {
            if (item._id === 'High')
                counts.High = item.count;
            if (item._id === 'Medium')
                counts.Medium = item.count;
            if (item._id === 'Low')
                counts.Low = item.count;
        });
        console.log('Priority counts:', counts);
        return counts;
    }
    catch (error) {
        let errorMessage = "Failed to fetch task priority counts";
        if (error instanceof Error) {
            errorMessage += `: ${error.message}`;
        }
        console.error("Error in getTaskPriorityCountsRepo:", error);
        throw new Error(errorMessage);
    }
});
exports.getTaskPriorityCountsRepo = getTaskPriorityCountsRepo;
const getAllUsersTaskStatusCountsRepo = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log("Fetching all users task status counts from DB...");
        const results = yield task_model_1.Task.aggregate([
            {
                $match: { status: { $exists: true, $ne: null } } // Exclude null/undefined
            },
            {
                $group: {
                    _id: "$status", // Keep original case
                    count: { $sum: 1 }
                }
            }
        ]);
        console.log("Raw all users status counts from DB:", results);
        const counts = {
            completed: 0,
            inProgress: 0,
            todo: 0
        };
        results.forEach(item => {
            if (item._id === 'completed')
                counts.completed = item.count;
            if (item._id === 'in-progress')
                counts.inProgress = item.count;
            if (item._id === 'todo')
                counts.todo = item.count;
        });
        console.log('All users task status counts:', counts);
        return counts;
    }
    catch (error) {
        let errorMessage = "Failed to fetch all users task status counts";
        if (error instanceof Error) {
            errorMessage += `: ${error.message}`;
        }
        console.error("Error in getAllUsersTaskStatusCountsRepo:", error);
        throw new Error(errorMessage);
    }
});
exports.getAllUsersTaskStatusCountsRepo = getAllUsersTaskStatusCountsRepo;
