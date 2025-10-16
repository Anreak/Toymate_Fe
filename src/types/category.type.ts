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