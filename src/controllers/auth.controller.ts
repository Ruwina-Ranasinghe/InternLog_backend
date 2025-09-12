import {Response} from 'express';
import {IRequest} from "../constants/request";
import {loginUserService, registerUserService} from "../services/auth.service";
import {verifyRefreshToken} from "../services/jwt.service";
import {ErrorMessages, HttpCodes, InfoMessages} from "../constants/messages";
import {Users} from "../constants/enums";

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
    console.log(InfoMessages.USER_LOGIN_STARTED);
    const data = await loginUserService(req.body);
    console.log(InfoMessages.USER_LOGIN_SUCCESSFUL);
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error: unknown) {
    console.error(error);
    const message = error instanceof Error ? error.message : "Something went wrong";
    return res.status(400).json({
      success: false,
      message,
    });
  }
};

export const RefreshTokenController = async (req: IRequest, res: Response) => {
  try {
    console.log(InfoMessages.TOKEN_REFRESH_STARTED);
    const rToken = req.body.refreshToken;
    if (!rToken) {
      console.warn("Refresh token not provided");
      return res.status(HttpCodes.UNAUTHORIZED).json({
        success: false,
        message: ErrorMessages.REFRESH_TOKEN_NOT_FOUND,
      });
    }
    const data = await verifyRefreshToken(rToken);
    console.log(InfoMessages.TOKEN_REFRESH_SUCCESSFUL);
    return res.status(HttpCodes.OK).json({
      success: true,
      data,
    });
  } catch (error: unknown) {
    console.error("Error refreshing admin token:", error);

    const message =
        error instanceof Error ? error.message : "Something went wrong while refreshing token";

    return res.status(HttpCodes.UNAUTHORIZED).json({
      success: false,
      message,
    });
  }
};
