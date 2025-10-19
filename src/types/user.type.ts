export interface IUsersListResponse {
    result: number;
    message: string; 
    data: {
        id: string; 
        userName: string;
        email: string;
        createdAt: string;
        lastLogin: string; 
        isActive: boolean;
        isBlacklisted: boolean;
        roles: string[]; 
    }[]; 
}
