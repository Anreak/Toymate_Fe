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
    }
}
