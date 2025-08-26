import {ITask, Task} from "../models/task.model";
import {
    createTaskRepo,
    deleteTaskRepo,
    getAllTasksRepo,
    getAllUsersTaskStatusCountsRepo,
    getTaskPriorityCountsRepo,
    getTasksRepo,
    getTaskStatusCountsRepo,
    updateTaskRepo
} from "../data_access/task.repo";

export const createTaskService = (data: any) => {
    return createTaskRepo(data);
};

export const getUserTasksService = (userId: string) => {
    return getTasksRepo({user: userId});
};

export const getAllTasksService = async () => {
    return getAllTasksRepo();
};

export const updateTaskService = (
    userId: string,
    taskId: string,
    updateData: Partial<ITask>
) => {
    return updateTaskRepo(userId, taskId, updateData);
};

export const deleteTaskService = async (
    userId: string,
    taskId: string
) => {
    return deleteTaskRepo(userId, taskId);
};

export const getTaskStatusCountsService = async (userId: string) => {
        const rawCounts = await getTaskStatusCountsRepo(userId);
        const counts = {
            completed: 0,
            inProgress: 0,
            todo: 0
        };
        rawCounts.forEach((item: { _id: string; count: number }) => {
            if (item._id === "completed") counts.completed = item.count;
            if (item._id === "in-progress") counts.inProgress = item.count;
            if (item._id === "todo") counts.todo = item.count;
        });
        return counts;
};
export const getTasksByUserService = (userId: string) => {
    return Task.find({ user: userId }).populate("user", "name email").exec();
};

export const getTaskPriorityCountsService = async () => {
    const results = await getTaskPriorityCountsRepo();
    const counts = {
        High: 0,
        Medium: 0,
        Low: 0
    };
    results.forEach(item => {
        if (item._id === 'High') counts.High = item.count;
        if (item._id === 'Medium') counts.Medium = item.count;
        if (item._id === 'Low') counts.Low = item.count;
    });
    return counts;
};

export const getAllUsersTaskStatusCountsService = async () => {
    const results = await  getAllUsersTaskStatusCountsRepo();
    const counts = {
        completed: 0,
        inProgress: 0,
        todo: 0
    };
    results.forEach(item => {
        if (item._id === 'completed') counts.completed = item.count;
        if (item._id === 'in-progress') counts.inProgress = item.count;
        if (item._id === 'todo') counts.todo = item.count;
    });
    return counts;
};
