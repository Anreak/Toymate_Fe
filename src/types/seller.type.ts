export interface ISellerData {
        id: string
        userId: string
        shopName: string
        description: string
        receiptEmail: string
        isVerified: boolean
        status: number  // 0: Unverified, 1: Pending, 2: Verified, 3: Rejected, 4: Banned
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


