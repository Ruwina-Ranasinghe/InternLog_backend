import { RefreshToken, IRefreshToken } from "../models/user.token.model";

export const createUserRefreshTokenRepo = async (data: {
    user: string;
    refreshToken: string;
}): Promise<IRefreshToken> => {
    const token = new RefreshToken(data);
    return token.save();
};

export const findOneUserRefreshTokenRepo = async (
    filters: Partial<{ user: string; refreshToken: string }>
): Promise<IRefreshToken | null> => {
    return RefreshToken.findOne(filters).exec();
};

export const findOneAndDeleteUserRefreshTokenRepo = async (
    filters: Partial<{ user: string; refreshToken: string }>
): Promise<IRefreshToken | null> => {
    return RefreshToken.findOneAndDelete(filters).exec();
};
