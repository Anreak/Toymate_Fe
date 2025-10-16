export interface ILoginRequest {
    email: string
    password: string
}

export interface ILoginResponse {
    result: number,
    message: string | null,
    data: string
}
