import type {AxiosError} from "axios";
import {notification} from "antd";

interface IErrorResponse {
    type?: string
    title?: string
    status?: number
    errors?: Record<string, string[]>
    traceId?: string
    message?: string
}

export const getErrorMessage = (error: AxiosError) => {
    const errorData: IErrorResponse = error.response?.data as IErrorResponse;
    if (errorData.message) {
        notification.error({message: errorData.message})
    }
    if (errorData.errors) {
        for (const [, value] of Object.entries(errorData.errors)) {
            for (const err of value) {
                notification.error({message: err})
            }
        }
    }
}

export const formatVND = (value: number) =>
    new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        maximumFractionDigits: 0,
    }).format(value);