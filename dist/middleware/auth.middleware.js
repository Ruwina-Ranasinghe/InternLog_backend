"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const jwt_1 = require("../util/jwt");
const authMiddleware = (requiredRole) => {
    return (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'No token provided' });
        }
        const token = authHeader.split(' ')[1];
        try {
            const decoded = (0, jwt_1.verifyToken)(token);
            req.user = decoded;
            // Role check
            if (requiredRole) {
                if (requiredRole === 'admin' && !decoded.isAdmin) {
                    return res.status(403).json({ message: 'Access denied: Admins only' });
                }
                if (requiredRole === 'user' && decoded.isAdmin) {
                    return res.status(403).json({ message: 'Access denied: Users only' });
                }
            }
            next();
        }
        catch (err) {
            return res.status(401).json({ message: 'Invalid or expired token' });
        }
    });
};
exports.authMiddleware = authMiddleware;
