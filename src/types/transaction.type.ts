export interface ITransactionResponse {
    id: number,
    sellerOrdersId: number,
    sellerId: number,
    transactionType: string,
    amount: number,
    platformFee: number,
    taxAmount: number,
    netSellerAmount: number,
    paymentGatewayRef: string,
    createdAt: string,
    isReversed: boolean,
    seller: string,
    sellerOrders: string
}

export interface IUpdateTransactionRequest {
    id: number,
    sellerOrdersId: number,
    sellerId: number,
    transactionType: "string",
    amount: number,
    platformFee: number,
    taxAmount: number,
    netSellerAmount: number,
    paymentGatewayRef: string
}

export interface ITransactionByIdResponse {
    result: number,
    message: string,
    data: {
        id: number,
        sellerOrdersId: number,
        sellerId: number,
        transactionType: string,
        amount: number,
        platformFee: number,
        taxAmount: number,
        netSellerAmount: number,
        paymentGatewayRef: string,
        createdAt: string,
        isReversed: boolean,
        seller: string,
        sellerOrders: string
    }
}