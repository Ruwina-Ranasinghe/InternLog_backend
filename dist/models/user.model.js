"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const mongoose_1 = require("mongoose");
const UserSchema = new mongoose_1.Schema({
    name: {
        type: mongoose_1.Schema.Types.String,
        required: [true, "Name is required"],
    },
    email: {
        type: mongoose_1.Schema.Types.String,
        required: [true, "Email is required"],
        unique: true,
    },
    password: {
        type: mongoose_1.Schema.Types.String,
        required: [true, "Password is required"],
    },
    isAdmin: {
        type: mongoose_1.Schema.Types.Boolean,
        default: false,
    },
}, {
    timestamps: true,
    collection: "users",
});
exports.User = (0, mongoose_1.model)("User", UserSchema);
