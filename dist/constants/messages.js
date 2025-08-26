"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpCodes = exports.InfoMessages = exports.ErrorMessages = void 0;
class ErrorMessages {
}
exports.ErrorMessages = ErrorMessages;
ErrorMessages.NO_USER_ACCOUNT_FOUND = "No account found with this email address";
ErrorMessages.USER_ALREADY_EXIST = "User already exist";
ErrorMessages.INVALID_CREDENTIALS = "Invalid password";
ErrorMessages.TASK_NOT_FOUND = "Task not found";
class InfoMessages {
}
exports.InfoMessages = InfoMessages;
//User Registration & Login
InfoMessages.USER_REGISTRATION_STARTED = "User registration started";
InfoMessages.USER_REGISTRATION_SUCCESSFUL = "User registration successful";
InfoMessages.USER_LOGIN_STARTED = "User login started";
InfoMessages.USER_LOGIN_SUCCESSFUL = "User login successful";
InfoMessages.USER_FETCHING_STARTED = "User fetching started";
InfoMessages.USER_FETCHING_SUCCESSFUL = "User fetching successful";
//Task Creation
InfoMessages.TASK_CREATION_STARTED = "Task creation started";
InfoMessages.TASK_CREATION_SUCCESSFUL = "Task creation successful";
InfoMessages.TASK_FETCHING_STARTED = "Task fetching started";
InfoMessages.TASK_FETCHING_SUCCESSFUL = "Task fetching successful";
InfoMessages.TASK_FETCHING_STARTED_BY_ADMIN = "Task fetching started by admin";
InfoMessages.TASK_FETCHING_SUCCESSFUL_BY_ADMIN = "Task fetching by admin";
InfoMessages.TASK_UPDATING_STARTED = "Task updating started";
InfoMessages.TASK_UPDATED = "Task updated";
InfoMessages.TASK_DELETING_STARTED = "Task deleting started";
InfoMessages.TASK_DELETE_SUCCESSFUL = "Task delete successful";
InfoMessages.TASK_STATUS_FETCHING_STARTED = "Task status count fetching started";
InfoMessages.TASK_STATUS_FETCHED = "Task status count fetching successful";
InfoMessages.ALL_USERS_STATUS_COUNTS_FETCHING_STARTED = 'Fetching all users task status counts started';
InfoMessages.ALL_USERS_STATUS_COUNTS_FETCHING_SUCCESS = 'All users task status counts fetched successfully';
class HttpCodes {
}
exports.HttpCodes = HttpCodes;
HttpCodes.OK = 200;
HttpCodes.CREATED = 201;
HttpCodes.ACCEPTED = 202;
HttpCodes.NO_CONTENT = 204;
HttpCodes.MOVED_PERMANENTLY = 301;
HttpCodes.FOUND = 302;
HttpCodes.NOT_MODIFIED = 304;
HttpCodes.BAD_REQUEST = 400;
HttpCodes.UNAUTHORIZED = 401;
HttpCodes.FORBIDDEN = 403;
HttpCodes.NOT_FOUND = 404;
HttpCodes.METHOD_NOT_ALLOWED = 405;
HttpCodes.CONFLICT = 409;
HttpCodes.UNPROCESSABLE_ENTITY = 422;
HttpCodes.INTERNAL_SERVER_ERROR = 500;
HttpCodes.NOT_IMPLEMENTED = 501;
HttpCodes.BAD_GATEWAY = 502;
HttpCodes.SERVICE_UNAVAILABLE = 503;
HttpCodes.GATEWAY_TIMEOUT = 504;
