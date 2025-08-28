import {Response} from 'express';
import {IRequest} from "../constants/request";
import {loginUserService, registerUserService} from "../services/auth.service";
import {InfoMessages} from "../constants/messages";

export const registerController = async (req: IRequest, res: Response) => {
  try {
    console.log(InfoMessages.USER_REGISTRATION_STARTED)
    const data = await registerUserService(req.body);
    console.log(InfoMessages.USER_REGISTRATION_SUCCESSFUL)
    res.send(data);
  } catch (e) {
    return res.send(e);
  }
}; 

export const loginController = async (req: IRequest, res: Response) => {
  try {
    console.log(InfoMessages.USER_LOGIN_STARTED)
    const data = await loginUserService(req.body);
    console.log(InfoMessages.USER_LOGIN_SUCCESSFUL)
    res.send(data);
  } catch (e) {
    return res.send(e);
  }
};
