export interface IAddToCartRequest {
    cartItems: { productId: number, quantity: number }[]
}

export type IUpdateCartRequest = IAddToCartRequest

export interface ICartItem {
    id?: number
    productId: number
    quantity: number
    price: number
    productName: string
    imageUrl?: string
}
