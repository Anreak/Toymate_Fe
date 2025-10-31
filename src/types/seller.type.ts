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
    bankCode: string | null,
    bankAccountNumber: string | null,
    citizenIdNumber: string | null,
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
        sellerId: number,
        categoryId: number,
        name: string,
        description: string,
        price: number,
        weight: number,
        isAvailable: true
}

export interface IAddressResponse {
    result: number
    message: string
    data: IBusinessAddress | null
}

export interface IGetAllSellersResponse {
    result: number
    message: string
    data: ISellerData[]
    totalItems: number
    totalPages: number
    currentPage: number
}

export interface ISellerDetailInfo {
    id: string
    userId: string
    shopName: string
    description: string
    receiptEmail: string
    bankCode: string
    bankAccountNumber: string
    citizenIdNumber: string
    businessAddress?: IBusinessAddress
}

export interface IVerificationRequestResponse {
    result: number
    message: string
    data: ImageUrl
}

export interface ImageUrl {
    citizenIdFrontUrl: string,
    citizenIdBackUrl: string
}

export interface ISellerDetailInfoResponse {
    result: number
    message: string
    data: ISellerDetailInfo
}

export interface IUserCreateSellerRequest {
    shopName: string
    description: string
    receiptEmail: string
    createdAt: string
}

export interface IUserCreateSellerResponse {
    result: number
    message: string | null
    data: {
        token: string
        role: string
        isSellerVerified: number
        userId: string
    }
}




