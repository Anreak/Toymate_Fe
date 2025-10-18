export interface IDiscountResponse {
    id: number,
    code: string,
    description: string,
    discountType: string,
    value: number,
    startDate: string,
    endDate: string,
    minimumOrderAmount: number,
    maximumUses: number,
    currentUses: number,
    isActive: boolean
}

export interface ICreateDiscountRequest {
    code: string,
    description: string,
    discountType: string,
    value: number,
    startDate: string,
    endDate: string,
    minimumOrderAmount: number,
    maximumUses: number,
    isActive: boolean
}

export type IUpdateDiscountRequest = IDiscountResponse



