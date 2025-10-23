import {useCallback, useState} from 'react';
import {useAxiosInstance} from './useAxiosInstance';
import {getErrorMessage} from '../utils/helpers';
import type {AxiosError, AxiosResponse} from 'axios';
import type {ICreateReviewRequest, IReviewResponse, IUpdateReviewRequest} from '../types/review.type';
import {notification} from 'antd';

export const useReview = () => {
    const instance = useAxiosInstance();
    const [reviews, setReviews] = useState<IReviewResponse[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const getReviewsByProductId = useCallback(async (productId: number) => {
        setIsLoading(true);
        try {
            const response: AxiosResponse<IReviewResponse[]> = await instance.get(`/api/Review/product/${productId}`);
            setReviews(response.data);
        } catch (error) {
            getErrorMessage(error as AxiosError);
            setReviews([]);
        } finally {
            setIsLoading(false);
        }
    }, [instance]);

    const createReview = useCallback(async (payload: ICreateReviewRequest) => {
        try {
            await instance.post('/api/Review', payload);
            notification.success({message: 'Đăng đánh giá thành công!'});
            await getReviewsByProductId(payload.productId);
            return true;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            return false;
        }
    }, [instance, getReviewsByProductId]);

    const updateReview = useCallback(async (payload: IUpdateReviewRequest) => {
        try {
            await instance.put('/api/Review', payload);
            notification.success({message: 'Cập nhật đánh giá thành công!'});
            await getReviewsByProductId(payload.productId);
            return true;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            return false;
        }
    }, [instance, getReviewsByProductId]);

    const deleteReview = useCallback(async (reviewId: number, productId: number) => {
        try {
            await instance.delete(`/api/Review/${reviewId}`);
            notification.success({message: 'Xóa đánh giá thành công!'});
            await getReviewsByProductId(productId);
            return true;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            return false;
        }
    }, [instance, getReviewsByProductId]);

    return {
        reviews,
        isLoading,
        getReviewsByProductId,
        createReview,
        updateReview,
        deleteReview,
    };
};