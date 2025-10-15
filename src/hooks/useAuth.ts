import {useState} from 'react';
import {useAxiosInstance} from "./useAxiosInstance";
import type {AxiosResponse} from "axios";
import type {ILoginRequest, ILoginResponse} from "../types/auth.type";
import {useDispatch} from "react-redux";
import {loginSuccess} from "../store/reducers/auth.ts";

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
            console.log(error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };


    return {login, isLoading};
};