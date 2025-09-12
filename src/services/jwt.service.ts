import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import {
  createUserRefreshTokenRepo,
  findOneUserRefreshTokenRepo,
  findOneAndDeleteUserRefreshTokenRepo
} from "../data_access/token.repo";

const ACCESS_TOKEN_SECRET = process.env.JWT_SECRET as string;
if (!ACCESS_TOKEN_SECRET) throw new Error("JWT_SECRET is not defined");
const ACCESS_TOKEN_EXPIRY = "15m";

const REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_SECRET as string;
if (!REFRESH_TOKEN_SECRET) throw new Error("JWT_REFRESH_SECRET is not defined");
const REFRESH_TOKEN_EXPIRY = "7d";

export const generateAccessToken = (payload: object) => {
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRY });
};

export const generateRefreshToken = async (userId: string) => {
  const refreshTokenId = uuidv4();
  const refreshToken = jwt.sign(
      { refreshToken: refreshTokenId },
      REFRESH_TOKEN_SECRET,
      { expiresIn: REFRESH_TOKEN_EXPIRY }
  );

  await createUserRefreshTokenRepo({
    user: userId,
    refreshToken: refreshTokenId,
  });

  return refreshToken;
};

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, ACCESS_TOKEN_SECRET);
};

export const verifyRefreshToken = async (token: string) => {
  try {
    const decoded: any = jwt.verify(token, REFRESH_TOKEN_SECRET);

    const storedToken = await findOneUserRefreshTokenRepo({
      refreshToken: decoded.refreshToken,
    });

    if (!storedToken) {
      throw new Error("Invalid refresh token");
    }

    return storedToken.user;
  } catch (err) {
    throw new Error("Invalid or expired refresh token");
  }
};

export const revokeRefreshToken = async (token: string) => {
  try {
    const decoded: any = jwt.decode(token) as any;
    if (decoded?.refreshToken) {
      await findOneAndDeleteUserRefreshTokenRepo({ refreshToken: decoded.refreshToken });
    }
  } catch (err) {
    console.error("Failed to revoke refresh token", err);
  }
};
