import {useState} from 'react';
import {useAxiosInstance} from "./useAxiosInstance";
import type {AxiosError, AxiosResponse} from "axios";
import type {ILoginRequest, ILoginResponse} from "../types/auth.type";
import {useDispatch} from "react-redux";
import {loginSuccess} from "../store/reducers/auth.ts";
import {getErrorMessage} from "../utils/helpers.ts";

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
            console.log("response", data);
            dispatch(loginSuccess(data));
            return data;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };


    return {login, isLoading};
};