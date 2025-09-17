import express from 'express';
import {
    loginController,
    logoutUserController,
    RefreshTokenController,
    registerController,
} from "../controllers/auth.controller";

const authRouter = express.Router();

authRouter.post('/register',registerController);
authRouter.post('/login',loginController);
authRouter.post('/logout',logoutUserController)
authRouter.post('/refresh', RefreshTokenController);


export default authRouter;