import { RefreshToken, IRefreshToken } from "../models/user.token.model";

// -------------------------
// Create a new refresh token
// -------------------------
export const createUserRefreshTokenRepo = async (data: {
    user: string;           // user ID
    refreshToken: string;   // random token string
}): Promise<IRefreshToken> => {
    const token = new RefreshToken(data);
    return token.save();
};

// -------------------------
// Find one refresh token
// -------------------------
export const findOneUserRefreshTokenRepo = async (
    filters: Partial<{ user: string; refreshToken: string }>
): Promise<IRefreshToken | null> => {
    return RefreshToken.findOne(filters).exec();
};

// -------------------------
// Delete one refresh token
// -------------------------
export const findOneAndDeleteUserRefreshTokenRepo = async (
    filters: Partial<{ user: string; refreshToken: string }>
): Promise<IRefreshToken | null> => {
    return RefreshToken.findOneAndDelete(filters).exec();
};

// -------------------------
// Delete all refresh tokens of a user (optional helper)
// -------------------------
export const deleteAllUserRefreshTokensRepo = async (userId: string): Promise<{ deletedCount?: number }> => {
    return RefreshToken.deleteMany({ user: userId }).exec();
};
