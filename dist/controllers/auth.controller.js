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
exports.login = exports.register = void 0;
const auth_service_1 = require("../services/auth.service");
const messages_1 = require("../constants/messages");
const register = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(messages_1.InfoMessages.USER_REGISTRATION_STARTED);
        const data = yield (0, auth_service_1.registerUserService)(req.body);
        console.log(messages_1.InfoMessages.USER_REGISTRATION_SUCCESSFUL);
        res.send(data);
    }
    catch (e) {
        next(e);
    }
});
exports.register = register;
const login = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(messages_1.InfoMessages.USER_LOGIN_STARTED);
        const data = yield (0, auth_service_1.loginUserService)(req.body);
        console.log(messages_1.InfoMessages.USER_LOGIN_SUCCESSFUL);
        res.send(data);
    }
    catch (e) {
        next(e);
    }
});
exports.login = login;
