export interface ICategoryResponse {
    id: number
    name: string
    description: string
}

export interface ICreateCategoryRequest {
    name: string
    description: string
}

export type IUpdateCategoryRequest = ICategoryResponse

export interface ICategoryByIdResponse {
    result: number,
    message: string,
    data: {
        id: number,
        name: string,
    }
}