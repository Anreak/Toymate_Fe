export interface IProductSummary {
    id: number;
    sellerId: number;
    sellerName: string;
    categoryId: number;
    categoryName: string;
    name: string;
    description: string;
    price: number;
    soldItem: number;
    quantity: number;
    imageUrl?: string;
    originalPrice?: number;
}

export interface IProductResponse {
    // id: number;
    // sellerId: number;
    // categoryId: number;
    // name: string;
    // description: string;
    // weight: number;
    // price: number;
    // soldItem: number;
    // quantity: number;
    // createdAt: string;
    // isAvailable: boolean;
    // cartitems: unknown[];
    // category: unknown | null;
    // orderitems: unknown[];
    // productimages: unknown[];
    // reviews: unknown[];
    // seller: unknown | null;
    // collections: unknown[];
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
