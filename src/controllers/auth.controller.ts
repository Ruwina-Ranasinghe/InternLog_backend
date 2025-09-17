import {Response} from 'express';
import {IRequest} from "../constants/request";
import {loginUserService, refreshTokenService, registerUserService} from "../services/auth.service";
import {revokeRefreshTokenService, verifyRefreshTokenService} from "../services/jwt.service";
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

    const { refreshToken } = req.body;
    const tokens = await refreshTokenService(refreshToken);

    console.log(InfoMessages.TOKEN_REFRESH_SUCCESSFUL);
    return res.status(HttpCodes.OK).json({
      success: true,
      ...tokens,
    });
  } catch (error: unknown) {
    console.error("Error refreshing token:", error);

    const message =
        error instanceof Error ? error.message : "Something went wrong while refreshing token";

    return res.status(HttpCodes.UNAUTHORIZED).json({
      success: false,
      message,
    });
  }
};

export const logoutUserController = async (req: IRequest, res: Response) => {
  try {
    req.log?.info(InfoMessages.USER_LOGOUT_STARTED, req.user);
    await revokeRefreshTokenService(req.body.refreshToken);
    req.log?.info(InfoMessages.LOGOUT_SUCCESSFUL, req.user);
    res.status(HttpCodes.OK).send({ message: InfoMessages.LOGOUT_SUCCESSFUL });
  } catch (e) {
    return res.send(e);
  }
};
