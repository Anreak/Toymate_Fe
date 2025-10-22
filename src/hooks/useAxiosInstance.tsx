import {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import {getAccessToken, logOut} from "../store/reducers/auth";
import {instance} from "../config/axiosInstance";
import type {AxiosError} from "axios";

export const useAxiosInstance = () => {
    const dispatch = useDispatch();
    const accessToken = useSelector(getAccessToken);

    useEffect(() => {
        const reqInterceptor = instance.interceptors.request.use(
            (config) => {
                if (accessToken && config.headers) {
                    config.headers.Authorization = `Bearer ${accessToken}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );
        const resInterceptor = instance.interceptors.response.use(
            (response) => response,
            async (error: AxiosError) => {
                const {response} = error;
                const status = response?.status;
                console.log(error)
                if ((status === undefined)) {
                    dispatch(logOut())
                    window.location.href = "/login";
                }
                return Promise.reject(error);
            }
        );

        return () => {
            instance.interceptors.request.eject(reqInterceptor);
            instance.interceptors.response.eject(resInterceptor);
        };
    }, [accessToken, dispatch]);

    return instance;
};
