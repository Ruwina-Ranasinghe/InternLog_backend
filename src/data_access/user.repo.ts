import {User} from "../models/user.model";
import {Users} from "../constants/enums";

interface PaginatedUsers {
    users: any[];
    totalUsers: number;
    totalPages: number;
    currentPage: number;
    hasNext: boolean;
    hasPrev: boolean;
}

export const findOneUserRepo = (filters: any) => {
    return User.findOne(filters).exec();
};
export const findOneUserIdRepo = (id: any) =>{
    return User.findOne(id).exec();
}

export const createUserRepo = (data:any) => {
    return new User(data).save();
};

export const getAllUsersRepo = async (page: number, limit: number): Promise<PaginatedUsers> => {
    const skip = (page - 1) * limit;

    // Get total count for pagination info
    const totalUsers = await User.countDocuments({isAdmin: false});

    // Get paginated users
    const users = await User.find({isAdmin: false}, "name email role")
        .skip(skip)
        .limit(limit)
        .exec();

    const totalPages = Math.ceil(totalUsers / limit);

    return {
        users,
        totalUsers,
        totalPages,
        currentPage: page,
        hasNext: page < totalPages,
        hasPrev: page > 1
    };
};

