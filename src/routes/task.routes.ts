import { Router} from "express";
import {authMiddleware} from "../middleware/auth.middleware";
import {
    createTaskController,
    deleteTaskController,
    getAllTasksController,
    getAllUsersTaskStatusCountsController,
    getTaskPriorityCountsController,
    getTaskStatusCountsController,
    getUserTasksController,
    getUserTasksByAdminController,
    updateTaskController
} from "../controllers/task.controller";
import {FileFields, Users} from "../constants/enums";
import {upload} from "../middleware/upload.middleware";

const taskRouter = Router();
taskRouter.get('/', authMiddleware(Users.ADMIN),getAllTasksController);
taskRouter.get('/user/:id', authMiddleware(Users.ADMIN),getUserTasksByAdminController);
taskRouter.get('/priority-counts', authMiddleware(Users.ADMIN), getTaskPriorityCountsController);
taskRouter.get('/all-users-status-counts', authMiddleware(Users.ADMIN), getAllUsersTaskStatusCountsController);

taskRouter.get('/get-tasks',authMiddleware(Users.USER),getUserTasksController);
taskRouter.post('/create-task', authMiddleware(Users.USER), upload.array(FileFields.ATTACHMENTS), createTaskController);
taskRouter.put('/update-task/:id', authMiddleware(Users.USER), upload.array(FileFields.ATTACHMENTS), updateTaskController);
taskRouter.delete('/delete-task/:id', authMiddleware(Users.USER), deleteTaskController);
taskRouter.get('/status-counts', authMiddleware(Users.USER), getTaskStatusCountsController);

export default taskRouter;