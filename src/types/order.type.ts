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

export interface IGetOrderCostRequest {
    shippingAddressId: number;
    discountCodeApplied?: string | null;
    orderItems: {
        productId: number;
        quantity: number;
    }[];
}

export interface IOrderCostResponse {
    subTotal: number;
    shippingFee: number;
    discountAmount: number;
    totalAmount: number;
}

interface ISellerOrderItem {
    productId: number;
    quantity: number;
}

export interface IOrderSeller {
    sellerId: number;
    sellerName: string;
    shippingFees: number;
    price: number;
    estimatedStartReceiveDate: string;
    estimatedEndReceiveDate: string;
    sellerOrderItems: ISellerOrderItem[];
}

export interface IOrderCostResponse {
    price: number;
    shippingFees: number;
    discountedPrice: number;
    finalPrice: number;
    orderSeller: IOrderSeller[];
}

export type ICreateOrderRequest = IGetOrderCostRequest;

export interface IOrderItem {
    id: number;
    productName: string;
    price: number;
    quantity: number;
    totalPrice: number;
    imageUrl: string;
}

export interface ISellerOrder {
    id: number;
    sellerId: number;
    shippingFee: number;
    sellerOrderStatus: 'Pending' | 'Confirmed' | 'Delivering' | 'Completed' | 'Cancelled';
    totalSellerAmount: number;
    createdAt: string;
    trackingCode: string | null;
    confirmedAt: string | null;
    delveringDate: string | null;
    // Optional fields that may be returned as human-friendly text (e.g., "Sáng 2025-11-04")
    deliveringAt?: string | null;
    pickingDate?: string | null;
    orderItems: IOrderItem[] | null;
}

export interface ISellerOrderSummary {
    result: number;
    message: string;
    data: ISellerOrder[];
}

export interface ISellerOrderDetailResponse {
    result: number;
    message: string;
    data: ISellerOrder;
}