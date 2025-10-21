import {useAxiosInstance} from "./useAxiosInstance.tsx";
import {useCallback, useState} from "react";
import type {IUpdateProfileRequest, IUserResponse} from "../types/user.type.ts";
import {getErrorMessage} from "../utils/helpers.ts";
import type {AxiosError, AxiosResponse} from "axios";
import {useSelector} from "react-redux";
import {getUserId} from "../store/reducers/auth.ts";

export const useUser = () => {
    const instance = useAxiosInstance()
    const userId = useSelector(getUserId)
    const [userProfile, setUserProfile] = useState<IUserResponse | null>(null)

    const getUserProfile = useCallback(async () => {
        try {
            const response: AxiosResponse<{
                data: IUserResponse
            }> = await instance.get(`/api/User/User_Profile?userId=${userId}`)
            setUserProfile(response.data.data)
            return response.data.data
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance, userId])

    const updateUserProfile = useCallback(async (payload: IUpdateProfileRequest) => {
        try {
            await instance.post(`/api/User/User_Profile/UpdateProfile`, payload)
            await getUserProfile()
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [getUserProfile, instance])

    return {userProfile, getUserProfile, updateUserProfile}
}