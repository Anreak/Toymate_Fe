import {useCallback, useState} from 'react';
import {useAxiosInstance} from "./useAxiosInstance";
import type {AxiosError, AxiosResponse} from "axios";
import type {
    IForgotPasswordRequest,
    ILoginRequest,
    ILoginResponse,
    IRegisterRequest,
    IResetPasswordRequest,
    IUpdatePasswordRequest,
    IVerifyEmailParams
} from "../types/auth.type";
import {useDispatch} from "react-redux";
import {loginSuccess} from "../store/reducers/auth.ts";
import {getErrorMessage} from "../utils/helpers.ts";
import {notification} from "antd";

export const useAuth = () => {
    const instance = useAxiosInstance();
    const dispatch = useDispatch();
    const [isLoading, setIsLoading] = useState(false);

    const login = async (payload: ILoginRequest) => {
        setIsLoading(true);
        try {
            const response: AxiosResponse<ILoginResponse> = await instance.post(
                "/api/Auth/login",
                payload
            );
            const data = response.data;
            dispatch(loginSuccess(data));
            return data;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const register = useCallback(async (payload: IRegisterRequest): Promise<boolean> => {
        setIsLoading(true);
        try {
            await instance.post('/api/Auth/register', payload);
            notification.success({
                message: 'Yêu cầu đăng ký đã được gửi. Vui lòng kiểm tra email của bạn để xác minh tài khoản.'
            });
            return true;
        } catch (err) {
            getErrorMessage(err as AxiosError);
            return false;
        } finally {
            setIsLoading(false);
        }
    }, [instance]);

    const verifyEmail = useCallback(async (params: IVerifyEmailParams): Promise<boolean> => {
        setIsLoading(true);
        try {
            await instance.get('/api/Auth/verify-email', {params});
            return true;
        } catch (err) {
            getErrorMessage(err as AxiosError);
            return false;
        } finally {
            setIsLoading(false);
        }
    }, [instance]);

    const forgotPassword = useCallback(async (payload: IForgotPasswordRequest): Promise<boolean> => {
        setIsLoading(true);
        try {
            await instance.post('/api/Auth/forgot-password', payload);
            notification.success({message: 'Password reset link has been sent. Please check your email.'});
            return true;
        } catch (err) {
            getErrorMessage(err as AxiosError);
            return false;
        } finally {
            setIsLoading(false);
        }
    }, [instance]);

    const resetPassword = useCallback(async (payload: IResetPasswordRequest): Promise<boolean> => {
        setIsLoading(true);
        try {
            await instance.post('/api/Auth/reset-password', payload);
            return true;
        } catch (err) {
            getErrorMessage(err as AxiosError);
            return false;
        } finally {
            setIsLoading(false);
        }
    }, [instance]);

    const updatePassword = useCallback(async (payload: IUpdatePasswordRequest) => {
        try {
            await instance.post('/api/User/User_Profile/UpdatePassword', payload);
        } catch (error) {
            getErrorMessage(error as AxiosError);
        }
    }, [instance])

    return {login, register, verifyEmail, forgotPassword, resetPassword, updatePassword, isLoading};
};