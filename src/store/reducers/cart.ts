import {createSelector, createSlice, type PayloadAction,} from "@reduxjs/toolkit";
import type {IAppState} from "../store.ts";
import type {IAddToCartRequest, ICartItem} from "../../types/cart.type.ts";

export type ICartState = IAddToCartRequest

const initialState: ICartState = {
    cartItems: []
}

const cartReducer = createSlice({
    name: "cart",
    initialState,
    reducers: {
        initCart: (state: ICartState, action: PayloadAction<ICartItem[]>) => {
            state.cartItems = action.payload
        }
    },
});

const rootState = (state: IAppState) => state.cart;

export const getCartCount = createSelector(
    rootState,
    (state: ICartState) => state?.cartItems?.length,
)

export const getCart = createSelector(
    rootState,
    (state: ICartState) => state?.cartItems
);

export const {initCart} = cartReducer.actions;

export default cartReducer;
