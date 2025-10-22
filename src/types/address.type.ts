export interface IProvinceResponse {
    id: number
    name: string
}

export type IDistrictResponse = IProvinceResponse
export type IWardResponse = IProvinceResponse

export interface IAddress {
    provinces: IProvinceResponse[]
    districts: IDistrictResponse[]
    wards: IWardResponse[]
}

export interface ICreateAddressRequest {
    userId: string
    addressLine: string
    provinceId: number
    districtId: number
    wardId: number
    recipientName: string
    recipientPhoneNumber: string
    isDefault: boolean
}

export interface IUserAddressResponse {
    addressId: number
    addressLine: string,
    provinceId: number,
    provinceName: string,
    districtId: number,
    districtName: string,
    wardId: number,
    wardName: string,
    recipientName: string,
    recipientPhoneNumber: string,
    isDefault: boolean
}

export interface IUpdateAddressRequest extends ICreateAddressRequest {
    id: number
}