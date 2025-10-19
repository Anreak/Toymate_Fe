export interface IAddToCartRequest {
    cartItems: ICartItem[]
}

export type IUpdateCartRequest = IAddToCartRequest

export interface ICartItem {
    id?: number
    productId: number
    quantity: number
}
