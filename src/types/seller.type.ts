export interface ISellerResponse {
    result: number
    message: string
    data: string | null
}

export interface ICreateSellerRequest {
        shopName: string,
        description: string,
        receiptEmail: string,
        createdAt: Date
}

export interface IInfoSellerRequest {
        bankCode: string,
        bankAccountNumber: string,
        citizenIdNumber: string,
        password: string
}

export interface IShopAdressRequest {
        userId: string,
        addressLine: string,
        provinceId: number,
        districtId: number,
        wardId: number,
        recipientName: string,
        recipientPhoneNumber: string,
        isDefault: boolean
      }

export interface ICreateProductRequest {
        sellerId: Number,
        categoryId: Number,
        name: string,
        description: string,
        price: Number,
        weight: Number,
        isAvailable: true
}
