import { Request, Response, NextFunction } from 'express';
import { IRequest } from "../constants/request";
import {verifyAccessTokenService} from "../services/jwt.service";
import { findOneUserIdRepo } from "../data_access/user.repo";

interface JwtPayload {
    id: string;
    isAdmin: boolean;
}

export const authMiddleware = (requiredRole?: 'admin' | 'user') => {
    return async (req: IRequest & { user?: JwtPayload }, res: Response, next: NextFunction) => {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const token = authHeader.split(' ')[1];

        try {
            const decoded = verifyAccessTokenService(token) as JwtPayload;

            const exist = await findOneUserIdRepo({ _id: decoded.id });
            if (!exist) {
                return res.status(401).json({ message: 'User not found' });
            }
            if (requiredRole) {
                if (requiredRole === 'admin' && !exist.isAdmin) {
                    return res.status(403).json({ message: 'Access denied: Admins only' });
                }
                if (requiredRole === 'user' && exist.isAdmin) {
                    return res.status(403).json({ message: 'Access denied: Users only' });
                }
            }
            req.user = {
                id: exist.id,
                isAdmin: exist.isAdmin
            };

            next();
        } catch (err) {
            return res.status(401).json({ message: 'Invalid or expired token' });
        }
    };
};
