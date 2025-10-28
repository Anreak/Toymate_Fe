import {useAxiosInstance} from "./useAxiosInstance.tsx";
import type {AxiosError, AxiosResponse} from "axios";
import type {ICreateDiscountRequest, IDiscountResponse, IUpdateDiscountRequest} from "../types/discount.type.ts";
import {useCallback, useState} from "react";
import {getErrorMessage} from "../utils/helpers.ts";
import {notification} from "antd";

export const useDiscount = () => {
    const instance = useAxiosInstance()
    const [listDiscounts, setListDiscounts] = useState<IDiscountResponse[]>([]);
    const [discount, setDiscount] = useState<IDiscountResponse | null>(null);

    const getListDiscounts = useCallback(async () => {
        try {
            const response: AxiosResponse<IDiscountResponse[]> = await instance.get("/api/Discount")
            setListDiscounts(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const createDiscount = async (payload: ICreateDiscountRequest) => {
        try {
            await instance.post("/api/Discount", payload)
            notification.success({message: "Tạo mã giảm giá thành công!"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const updateDiscount = async (payload: IUpdateDiscountRequest) => {
        try {
            await instance.put("/api/Discount", payload)
            notification.success({message: "Cập nhật mã giảm giá thành công!"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const deleteDiscount = async (id: number) => {
        try {
            await instance.delete(`/api/Discount/${id}`)
            notification.success({message: "Xoá mã giảm giá thành công!"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const getDiscountById = useCallback(async (id: number): Promise<IDiscountResponse | null> => {
        try {
            const response: AxiosResponse<IDiscountResponse> = await instance.get(`/api/Discount/${id}`)
            return response.data
        } catch (error) {
            getErrorMessage(error as AxiosError)
            return null
        }
    }, [instance])

    const getDiscountByCode = useCallback(async (code: string): Promise<IDiscountResponse | null> => {
        try {
            const response: AxiosResponse<IDiscountResponse> = await instance.get(`/api/Discount/code/${code}`)
            setDiscount(response.data)
            return response.data
        } catch (error) {
            getErrorMessage(error as AxiosError)
            return null
        }
    }, [instance])

    return {
        listDiscounts,
        discount,
        getListDiscounts,
        createDiscount,
        updateDiscount,
        deleteDiscount,
        getDiscountById,
        getDiscountByCode
    }
}
