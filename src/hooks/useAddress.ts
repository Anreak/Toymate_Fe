import {useAxiosInstance} from "./useAxiosInstance.tsx";
import {useCallback, useState} from "react";
import {getErrorMessage} from "../utils/helpers.ts";
import type {AxiosError, AxiosResponse} from "axios";
import type {
    IAddress,
    ICreateAddressRequest,
    IDistrictResponse,
    IProvinceResponse,
    IUpdateAddressRequest,
    IUserAddressResponse,
    IWardResponse
} from "../types/address.type.ts";
import {useSelector} from "react-redux";
import {getUserId} from "../store/reducers/auth.ts";
import {notification} from "antd";

export const useAddress = () => {
    const instance = useAxiosInstance()
    const userId = useSelector(getUserId)
    const [address, setAddress] = useState<IAddress>({
        provinces: [],
        districts: [],
        wards: []
    })
    const [userAddresses, setUserAddresses] = useState<IUserAddressResponse[]>([]);

    const getProvinces = useCallback(async () => {
        try {
            const response: AxiosResponse<IProvinceResponse[]> = await instance.get(`/api/Address/provinces`)
            setAddress(prev => ({
                ...prev, provinces: response.data
            }))
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const getDistricts = useCallback(async (provinceId: number) => {
        try {
            const response: AxiosResponse<IDistrictResponse[]> = await instance.get(`/api/Address/districts/${provinceId}`)
            setAddress((prev: IAddress) => ({...prev, districts: response.data}))
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const getWards = useCallback(async (districtId: number) => {
        try {
            const response: AxiosResponse<IWardResponse[]> = await instance.get(`/api/Address/wards/${districtId}`)
            setAddress((prev: IAddress) => ({...prev, wards: response.data}))
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const getUserAddresses = useCallback(async () => {
        try {
            const response: AxiosResponse<IUserAddressResponse[]> = await instance.get(`/api/User/addresses/${userId}`)
            setUserAddresses(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance, userId])

    const createAddress = useCallback(async (payload: ICreateAddressRequest) => {
        try {
            await instance.post(`/api/User/addresses`, payload)
            notification.success({message: 'Thêm địa chỉ mới thành công!'});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const updateAddress = useCallback(async (payload: IUpdateAddressRequest) => {
        try {
            await instance.put(`/api/User/addresses`, payload)
            notification.success({message: 'Cập nhật địa chỉ thành công!'});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const deleteAddress = useCallback(async (addressId: number) => {
        try {
            await instance.delete(`/api/User/addresses/${addressId}`)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    return {
        address,
        userAddresses,
        getProvinces,
        getDistricts,
        getUserAddresses,
        createAddress,
        updateAddress,
        deleteAddress,
        getWards
    }
}