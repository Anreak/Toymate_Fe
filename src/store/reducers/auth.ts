import { createSelector, createSlice, type PayloadAction, } from "@reduxjs/toolkit";
import type { IAppState } from "../store.ts";
import type { ILoginResponse } from "../../types/auth.type.ts";
import type { IUserCreateSellerResponse } from "../../types/seller.type.ts";

export interface IAuthState {
    isUserAuthenticated: boolean;
    accessToken: string;
    roleName: string
    userId: string
}

const initialState: IAuthState = {
    isUserAuthenticated: false,
    accessToken: "",
    roleName: "",
    userId: "",
};

const authReducer = createSlice({
    name: "user",
    initialState,
    reducers: {
        loginSuccess(state: IAuthState, action: PayloadAction<ILoginResponse | IUserCreateSellerResponse>) {
            const { data } = action.payload;
            state.isUserAuthenticated = true;
            state.accessToken = data.token
            state.roleName = data.role
            state.userId = data.userId
        },
        setAccessToken(state: IAuthState, action: PayloadAction<string>) {
            state.accessToken = action.payload;
        },
        logOut() {
            return initialState;
        },
    },
});

const rootState = (state: IAppState) => state.auth;

export const getAccessToken = createSelector(
    rootState,
    (state: IAuthState) => state.accessToken,
);
export const getRole = createSelector(
    rootState,
    (state: IAuthState) => state.roleName,
);
export const isUserAuthenticated = createSelector(
    rootState,
    (state: IAuthState) => state.isUserAuthenticated,
);

export const getUserId = createSelector(
    rootState,
    (state: IAuthState) => state.userId,
)
export const { logOut, loginSuccess, setAccessToken } = authReducer.actions;

export default authReducer;
