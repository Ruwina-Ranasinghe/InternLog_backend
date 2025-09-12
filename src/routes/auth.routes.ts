import express from 'express';
import {loginController, RefreshTokenController, registerController,} from "../controllers/auth.controller";

const authRouter = express.Router();

authRouter.post('/register',registerController);
authRouter.post('/login',loginController);
authRouter.post('/refresh', RefreshTokenController);


export default authRouter;