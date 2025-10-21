export interface IUsersListResponse {
    result: number;
    message: string;
    data: IUserResponse[];
}

export interface IUserResponse {
    id: string;
    userName: string;
    email: string;
    phoneNumber?: string;
    createdAt: string;
    lastLogin: string;
    isActive: boolean;
    isBlacklisted: boolean;
    roles: string[];
}

export interface IUpdateProfileRequest {
    email: string
    username: string
    phoneNumber: string
}
