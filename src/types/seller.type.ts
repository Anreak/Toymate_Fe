export interface IBusinessAddress {
    addressId: number
    addressLine: string
    districtId: number
    districtName: string
    isDefault: boolean
    provinceId: number
    provinceName: string
    recipientName: string
    recipientPhoneNumber: string
    wardId: number
    wardName: string
}

export interface ISellerData {
    id: string
    userId: string
    shopName: string
    description: string
    receiptEmail: string
    isVerified: number
    businessAddress: IBusinessAddress | null
}

export interface ISellerResponse {
    result: number
    message: string
    data: ISellerData | null
}

export interface ICreateSellerRequest {
        shopName: string,
        description: string,
        receiptEmail: string,
        createdAt: Date
}

export interface IUpdateShopInfoRequest {
        shopName: string,
        description: string,
        receiptEmail: string,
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


