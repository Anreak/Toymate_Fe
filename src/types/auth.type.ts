export interface ILoginRequest {
    email: string
    password: string
}

export interface ILoginResponse {
    result: number,
    message: string | null,
    data: {
        token: string
        role: string
        userId: string
    }
}

export interface IRegisterRequest {
    email: string;
    username: string;
    password: string;
}

export interface IVerifyEmailParams {
    token: string;
    userId: string;
}


export interface IForgotPasswordRequest {
    email: string;
}

export interface IResetPasswordRequest {
    token: string;
    userId: string;
    newPassword: string;
}

export interface IUpdatePasswordRequest {
    oldPassword: string;
    newPassword: string;
}