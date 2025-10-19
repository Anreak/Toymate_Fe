import { useAxiosInstance } from "./useAxiosInstance.tsx";
import type { AxiosError, AxiosResponse } from "axios";
import type { ITransactionByIdResponse, ITransactionResponse, IUpdateTransactionRequest } from "../types/transaction.type.ts";
import { useCallback, useState } from "react";
import { getErrorMessage } from "../utils/helpers.ts";
import { notification } from "antd";

export const useTransaction = () => {
    const instance = useAxiosInstance()
    const [listTransactions, setListTransactions] = useState<ITransactionResponse[]>([]);

    const getListTransactions = useCallback(async () => {
        try {
            const response: AxiosResponse<ITransactionResponse[]> = await instance.get("/api/Transaction")
            setListTransactions(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const updateTransaction = async (payload: IUpdateTransactionRequest) => {
        try {
            await instance.put("/api/Transaction", payload)
            notification.success({ message: "Cập nhật giao dịch thành công!" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const deleteTransaction = async (id: number) => {
        try {
            await instance.delete(`/api/Transaction/${id}`)
            notification.success({ message: "Xoá giao dịch thành công!" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const getTransactionById = useCallback(async (id: number): Promise<ITransactionResponse | null> => {
        try {
            const response: AxiosResponse<ITransactionByIdResponse> = await instance.get(`/api/Transaction/${id}`);
            return response.data.data;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            return null;
        }
    }, [instance]);

    return { listTransactions, getListTransactions, updateTransaction, deleteTransaction, getTransactionById }
}