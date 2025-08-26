import mongoose from "mongoose";

export const taskStatusCountsPipeline = (userId: string | mongoose.Types.ObjectId) => [
    { $match: { user: new mongoose.Types.ObjectId(userId) } },
    { $group: { _id: "$status", count: { $sum: 1 } } },
];

export const taskPriorityCountsPipeline = ()=>[
    {$match: { priority: { $exists: true, $ne: null } } },
    {$group: {_id: "$priority", count: { $sum: 1 } } },
];

export const allUsersTaskStatusCountsPipeline = ()=> [
    {$match: { status: { $exists: true, $ne: null } } },
    {$group: {_id: "$status", count: { $sum: 1 } } },
];