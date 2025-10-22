export interface IOrderResponse {
    id: number,
    userId: string,
    shippingAddressId: number,
    orderDate: string,
    status: string,
    subtotalAmount: number,
    totalShippingFee: number,
    finalAmount: number,
    discountCodeApplied: string,
    discountAmountApplied: number,
    reasonForCancelation: string
}