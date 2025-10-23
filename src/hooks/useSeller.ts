import {useAxiosInstance} from "./useAxiosInstance.tsx";
import {useCallback, useState} from "react";
import type {
    ICreateSellerRequest,
    IInfoSellerRequest,
    ISellerResponse,
    IShopAdressRequest,
    IUpdateShopInfoRequest
} from "../types/seller.type.ts";
import {getErrorMessage} from '../utils/helpers';
import type {AxiosError, AxiosResponse} from 'axios';
import {notification} from "antd";

export const useSeller = () => {
    const instance = useAxiosInstance();
    const [seller, setSeller] = useState<ISellerResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const createSeller = async (payload: ICreateSellerRequest) => {
        try {
            const response: AxiosResponse<ISellerResponse> = await instance.post("/api/Seller/create", payload)
            setSeller(response.data)
            notification.success({message: "Tạo Seller thành công!"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const getSeller = useCallback(async () => {
        setLoading(true);
        try {
            const response: AxiosResponse<ISellerResponse> = await instance.get("/api/Seller/shop")
            setSeller(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        } finally {
            setLoading(false);
        }
    }, [instance])

    const getSellerById = useCallback(async (sellerId: number) => {
        setLoading(true);
        try {
            const response: AxiosResponse<ISellerResponse> = await instance.get(`/api/Seller/shop/${sellerId}`)
            setSeller(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        } finally {
            setLoading(false);
        }
    }, [instance])

    const updateSellerShop = async (payload: IUpdateShopInfoRequest) => {
        try {
            const response: AxiosResponse<ISellerResponse> = await instance.put("/api/Seller/shop/info", payload)
            setSeller(response.data)
            notification.success({message: "Cập nhật thông tin seller thành công!"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }

    }

    const updateSellerInfo = async (payload: IInfoSellerRequest) => {
        try {
            const response: AxiosResponse<ISellerResponse> = await instance.put("/api/Seller/info", payload)
            if (response.data.message === "Wrong Password") {
                notification.error({message: response.data.message});
                return;
            }
            setSeller(response.data)
            notification.success({message: "Cập nhật thông tin seller thành công!"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const updateShopAddress = async (payload: IShopAdressRequest) => {
        try {
            await instance.put("/api/Seller/shop/address", payload)
            await getSeller();
            notification.success({message: "Cập nhật địa chỉ seller thành công"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const createShopAdress = async (payload: IShopAdressRequest) => {
        try {
            await instance.post("/api/Seller/shop/address", payload)
            await getSeller(); // Reload seller data
            notification.success({message: "Tạo địa chỉ seller thành công"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const sendVerificationRequest = async () => {
        try {
            await instance.post("/api/Seller/verification-request");
            notification.success({message: "Gửi yêu cầu xác minh thành công"});
        } catch (error) {
            getErrorMessage(error as AxiosError);
        }
    };


    return {
        seller,
        loading,
        createSeller,
        updateSellerShop,
        getSeller,
        getSellerById,
        updateSellerInfo,
        updateShopAddress,
        sendVerificationRequest,
        createShopAdress
    }
}