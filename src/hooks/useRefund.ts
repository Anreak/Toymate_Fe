import {useCallback, useState} from 'react';
import {useAxiosInstance} from './useAxiosInstance';
import {getErrorMessage} from '../utils/helpers';
import type {AxiosError} from 'axios';
import type {ICreateRefundRequest} from '../types/refund.type';
import {notification} from 'antd';

export const useRefund = () => {
    const instance = useAxiosInstance();
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const createRefundRequest = useCallback(async (payload: ICreateRefundRequest): Promise<boolean> => {
        setIsLoading(true);
        try {
            await instance.post('/api/Refund', payload);
            notification.success({message: 'Gửi yêu cầu hoàn tiền thành công! Chúng tôi sẽ xem xét và phản hồi sớm.'});
            return true;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            return false;
        } finally {
            setIsLoading(false);
        }
    }, [instance]);

    return {
        isLoading,
        createRefundRequest,
    };
};