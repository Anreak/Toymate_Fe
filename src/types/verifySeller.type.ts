export interface IVerifySellerData {
    id: number,
    userId: string,
    shopName: string,
    description: string,
    receiptEmail: string,
    createdAt: string,
    isVerified: number
}

export interface IVerifySellerResponse {
    result: number
    message: string
    data: IVerifySellerData | null
}