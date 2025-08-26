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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUserService = exports.registerUserService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jwt_1 = require("../util/jwt");
const user_repo_1 = require("../data_access/user.repo");
const messages_1 = require("../constants/messages");
const registerUserService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const exist = yield (0, user_repo_1.findOneUserRepo)({ email: data.email });
    if (exist)
        throw new Error(messages_1.ErrorMessages.USER_ALREADY_EXIST);
    const hashedPassword = yield bcrypt_1.default.hash(data.password, 10);
    const user = yield (0, user_repo_1.createUserRepo)({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        isAdmin: data.isAdmin
    });
    return {
        id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
    };
});
exports.registerUserService = registerUserService;
const loginUserService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield (0, user_repo_1.findOneUserRepo)({ email: data.email });
    if (!user)
        throw new Error(messages_1.ErrorMessages.NO_USER_ACCOUNT_FOUND);
    const isMatch = yield bcrypt_1.default.compare(data.password, user.password);
    if (!isMatch)
        throw new Error(messages_1.ErrorMessages.INVALID_CREDENTIALS);
    return {
        id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: (0, jwt_1.generateToken)({ id: user._id, isAdmin: user.isAdmin })
    };
});
exports.loginUserService = loginUserService;
