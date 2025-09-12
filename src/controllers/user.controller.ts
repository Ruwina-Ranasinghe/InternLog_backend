import {NextFunction, Response} from "express";
import {IRequest} from "../constants/request";
import {InfoMessages} from "../constants/messages";
import {getAllUsersService} from "../services/user.service";

export const getAllUsersController = async (req: IRequest, res: Response) => {
    try {
        console.log(InfoMessages.USER_FETCHING_STARTED);

        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 70;

        const data = await getAllUsersService(page, limit);
        console.log(InfoMessages.USER_FETCHING_SUCCESSFUL);
        res.send(data);
    } catch (e) {
        return res.send(e);
    }
};