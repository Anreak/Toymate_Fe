import { useCallback, useState } from 'react';
import { useAxiosInstance } from './useAxiosInstance';
import { getErrorMessage } from '../utils/helpers';
import type { AxiosError, AxiosResponse } from 'axios';
import type { ICreateRefundRequest, IRefundResponse, IUpdateRefundRequest } from '../types/refund.type';
import { notification } from 'antd';

export const useRefund = () => {
    const instance = useAxiosInstance();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [listRefundRequest, setListRefundRequest] = useState<IRefundResponse[]>([]);

    const getListRefundRequest = useCallback(async () => {
        try {
            const response: AxiosResponse<IRefundResponse[]> = await instance.get("/api/Refund")
            setListRefundRequest(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const createRefundRequest = useCallback(async (payload: ICreateRefundRequest): Promise<boolean> => {
        setIsLoading(true);
        try {
            await instance.post('/api/Refund', payload);
            notification.success({ message: 'Gửi yêu cầu hoàn tiền thành công! Chúng tôi sẽ xem xét và phản hồi sớm.' });
            return true;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            return false;
        } finally {
            setIsLoading(false);
        }
    }, [instance]);

    const updateRefundStatus = async (payload: IUpdateRefundRequest) => {
        try {
            await instance.put("/api/Refund", payload)
            notification.success({ message: "Cập nhật trạng thái hoàn tiền thành công!" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    return {
        isLoading,
        listRefundRequest,
        getListRefundRequest,
        createRefundRequest,
        updateRefundStatus
    };
};