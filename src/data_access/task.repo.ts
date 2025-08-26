import {ITask, Task} from "../models/task.model";
import mongoose from "mongoose";
import {
    allUsersTaskStatusCountsPipeline,
    taskPriorityCountsPipeline,
    taskStatusCountsPipeline
} from "./pipelines/taskStatusCountsPipeline";

export const createTaskRepo = (data: any) => {
    return new Task(data).save();
};

export const getTasksRepo = (filters: any)=>{
    return Task.find(filters).populate("user", "name email").exec();
}

export const getAllTasksRepo = () => {
    return Task.find({}).populate("user", "name email").exec();
}

export const updateTaskRepo = (
    userId: string | mongoose.Types.ObjectId,
    taskId: string,
    updateData: Partial<ITask>
) => {
    return Task.findOneAndUpdate(
        { _id: taskId, user: userId },
        updateData,
        { new: true }
    ).exec();
};

export const deleteTaskRepo =(
    userId: string,
    taskId: string
)  => {
    return Task.findOneAndDelete({ _id: taskId, user: userId }).exec();
}

export const getTaskStatusCountsRepo = async (userId: string | mongoose.Types.ObjectId) => {
        return Task.aggregate(taskStatusCountsPipeline(userId));
};

export const getTaskPriorityCountsRepo = async () => {
        return  Task.aggregate(taskPriorityCountsPipeline());
};

export const getAllUsersTaskStatusCountsRepo = async () => {
    try {
        return  Task.aggregate(allUsersTaskStatusCountsPipeline());
    } catch (error: unknown) {
        let errorMessage = "Failed to fetch all users task status counts";
        if (error instanceof Error) {
            errorMessage += `: ${error.message}`;
        }
        console.error("Error in getAllUsersTaskStatusCountsRepo:", error);
        throw new Error(errorMessage);
    }
};