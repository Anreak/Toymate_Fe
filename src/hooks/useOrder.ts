import {useAxiosInstance} from "./useAxiosInstance.tsx";
import type {AxiosError, AxiosResponse} from "axios";
import type {
    ICreateOrderRequest,
    IGetOrderCostRequest,
    IOrderCostResponse,
    IOrderResponse,
    ISellerOrder
} from "../types/order.type.ts";
import {useCallback, useState} from "react";
import {getErrorMessage} from "../utils/helpers.ts";
import {notification} from "antd";
import {useNavigate} from "react-router-dom";

class ICreateOrderResponse {
}

export const useOrder = () => {
    const instance = useAxiosInstance()
    const navigate = useNavigate()
    const [listOrder, setListOrder] = useState<IOrderResponse[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [orderCost, setOrderCost] = useState<IOrderCostResponse | null>(null);
    const [order, setOrder] = useState<IOrderResponse | null>(null);
    const [sellerOrders, setSellerOrders] = useState<ISellerOrder[]>([]);

    const getListOrder = useCallback(async () => {
        try {
            const response: AxiosResponse<IOrderResponse[]> = await instance.get("/api/Order")
            setListOrder(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const getOrderDetail = useCallback(async (id: number) => {
        try {
            const response: AxiosResponse<IOrderResponse> = await instance.get(`/api/Order/${id}`)
            setOrder(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const getOrderCost = useCallback(async (payload: IGetOrderCostRequest) => {
        setIsLoading(true);
        try {
            const response: AxiosResponse<{
                data: IOrderCostResponse
            }> = await instance.post('/api/Order/GetCost', payload);
            setOrderCost(response.data.data);
            return response.data.data;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            navigate("/cart")
        } finally {
            setIsLoading(false);
        }
    }, [instance, navigate]);

    const placeOrder = useCallback(async (payload: ICreateOrderRequest) => {
        setIsLoading(true);

        try {
            const response: AxiosResponse<ICreateOrderResponse> = await instance.post('/api/Order', payload);
            notification.success({message: 'Đặt hàng thành công!'});
            return response.data;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            return null;
        } finally {
            setIsLoading(false);
        }
    }, [instance]);

    const getOrderHistory = useCallback(async () => {
        setIsLoading(true);
        try {
            const response: AxiosResponse<{ data: ISellerOrder[] }> = await instance.get('/api/Order/user-sellers');
            setSellerOrders(response.data.data);
        } catch (error) {
            getErrorMessage(error as AxiosError);
            setSellerOrders([]);
        } finally {
            setIsLoading(false);
        }
    }, [instance]);

    const userUpdateOrderStatus = useCallback(async (sellerOrderId: number, orderStatus: ISellerOrder['sellerOrderStatus']) => {
        setIsLoading(true);
        try {
            await instance.get(`/UserChangeOrder/${sellerOrderId}/${orderStatus}`);
            notification.success({message: "Huỷ đơn hàng thành công."})
        } catch (error) {
            getErrorMessage(error as AxiosError);
        } finally {
            setIsLoading(false);
        }
    }, [instance]);

    const updateOrderStatus = useCallback(async (sellerOrderId: number, newStatus: ISellerOrder['sellerOrderStatus'], note: string = "") => {
        setIsLoading(true);
        try {
            await instance.post(`/api/Order/seller-order/${sellerOrderId}/status`, {
                sellerOrderId,
                newStatus,
                note
            });
        } catch (error) {
            getErrorMessage(error as AxiosError);
        } finally {
            setIsLoading(false);
        }
    }, [instance]);

    return {
        order,
        listOrder,
        orderCost,
        sellerOrders,
        isLoading,
        getListOrder,
        getOrderDetail,
        getOrderCost,
        placeOrder,
        getOrderHistory,
        updateOrderStatus,
        userUpdateOrderStatus,
    }
}