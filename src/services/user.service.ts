import {getAllUsersRepo} from "../data_access/user.repo";

export const getAllUsersService = (page: number, limit: number) => {
    return getAllUsersRepo(page, limit);
};