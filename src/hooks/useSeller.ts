import { useAxiosInstance } from "./useAxiosInstance.tsx";
import { useCallback, useState } from "react";
import type {
    ICreateSellerRequest,
    IInfoSellerRequest,
    ISellerResponse,
    IShopAdressRequest,
    IUpdateShopInfoRequest,
    IUserCreateSellerRequest,
    IUserCreateSellerResponse
} from "../types/seller.type.ts";
import { getErrorMessage } from '../utils/helpers';
import type { ISellerOrderDetailResponse, ISellerOrderSummary } from "../types/order.type.ts";
import type { AxiosError, AxiosResponse } from 'axios';
import { notification } from "antd";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../store/reducers/auth.ts";

export const useSeller = () => {
    const instance = useAxiosInstance();
    const dispatch = useDispatch();
    const [seller, setSeller] = useState<ISellerResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [sellerOrders, setSellerOrders] = useState<ISellerOrderSummary | null>(null);
    const [sellerOrderDetail, setSellerOrderDetail] = useState<ISellerOrderDetailResponse | null>(null);

    const createSeller = async (payload: ICreateSellerRequest) => {
        try {
            const response: AxiosResponse<ISellerResponse> = await instance.post("/api/Seller/create", payload)
            setSeller(response.data)
            notification.success({ message: "Tạo Seller thành công, vui lòng đăng nhập lại để sử dụng chức năng!" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const userCreateSeller = async (payload: IUserCreateSellerRequest) => {
        try {
            const response: AxiosResponse<IUserCreateSellerResponse> = await instance.post("/api/Seller/create", payload)
            const data = response.data
            console.log(data)
            dispatch(loginSuccess(data))
            notification.success({ message: "Đăng ký Seller thành công!" });
            return response.data;
        } catch (error) {
            getErrorMessage(error as AxiosError)
            return null;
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
            notification.success({ message: "Cập nhật thông tin seller thành công!" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }

    }

    const updateSellerInfo = async (payload: IInfoSellerRequest) => {
        try {
            const response: AxiosResponse<ISellerResponse> = await instance.put("/api/Seller/info", payload)
            if (response.data.message === "Wrong Password") {
                notification.error({ message: response.data.message });
                return;
            }
            setSeller(response.data)
            notification.success({ message: "Cập nhật thông tin seller thành công!" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const updateShopAddress = async (payload: IShopAdressRequest) => {
        try {
            await instance.put("/api/Seller/shop/address", payload)
            await getSeller();
            notification.success({ message: "Cập nhật địa chỉ seller thành công" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const createShopAdress = async (payload: IShopAdressRequest) => {
        try {
            await instance.post("/api/Seller/shop/address", payload)
            await getSeller(); // Reload seller data
            notification.success({ message: "Tạo địa chỉ seller thành công" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const sendVerificationRequest = async () => {
        try {
            await instance.post("/api/Seller/verification-request");
            notification.success({ message: "Gửi yêu cầu xác minh thành công" });
        } catch (error) {
            getErrorMessage(error as AxiosError);
        }
    };

    const getSellerOrders = useCallback(async () => {
        setLoading(true);
        try {
            const response: AxiosResponse<ISellerOrderSummary> = await instance.get("/GetOrders")
            setSellerOrders(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        } finally {
            setLoading(false);
        }
    }, [instance])

    const getDetailSellerOrder = useCallback(async (sellerOrdersId: number) => {
        setLoading(true);
        try {
            const response: AxiosResponse<ISellerOrderDetailResponse> = await instance.get(`/GetOrdersById/${sellerOrdersId}`)
            setSellerOrderDetail(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        } finally {
            setLoading(false);
        }
    }, [instance])

    const confirmSellerOrder = async (SellerOrderId: number) => {
        try {
            await instance.get(`/ConfirmOrder/${SellerOrderId}`)
            await getSellerOrders();
            notification.success({ message: "Xác nhận đơn hàng thành công" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const denySellerOrder = async (SellerOrderId: number) => {
        try {
            await instance.get(`/DenyOrder/${SellerOrderId}`)
            await getSellerOrders();
            notification.success({ message: "Huỷ đơn hàng thành công" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }


    return {
        seller,
        sellerOrders,
        sellerOrderDetail,
        loading,
        createSeller,
        userCreateSeller,
        updateSellerShop,
        getSeller,
        getSellerById,
        getDetailSellerOrder,
        getSellerOrders,
        confirmSellerOrder, denySellerOrder,
        updateSellerInfo,
        updateShopAddress,
        sendVerificationRequest,
        createShopAdress
    }
}