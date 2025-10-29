import React, {useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {Link, useNavigate} from "react-router-dom";
import {Avatar, Breadcrumb, Button, Empty, Input, notification, Radio,} from "antd";
import {getCart} from "../../store/reducers/cart.ts";
import {useCart} from "../../hooks/useCart.ts";
import {useAddress} from "../../hooks/useAddress.ts";
import {useOrder} from "../../hooks/useOrder.ts";
import {formatVND} from "../../utils/helpers.ts";
import type {IGetOrderCostRequest} from "../../types/order.type.ts";
import dayjs from "dayjs";

const CheckoutPage: React.FC = () => {
    const navigate = useNavigate();

    const cartItems = useSelector(getCart);
    const {getCart: fetchCart} = useCart();
    const {userAddresses, getUserAddresses} = useAddress();
    const {orderCost, isLoading, getOrderCost, placeOrder} = useOrder();

    const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
    const [discountCode, setDiscountCode] = useState("");
    // const [paymentMethod, setPaymentMethod] = useState<"cod" | "banking">("cod");

    useEffect(() => {
        fetchCart().then();
        getUserAddresses().then();
    }, [fetchCart, getUserAddresses]);

    useEffect(() => {
        if (userAddresses.length > 0 && selectedAddressId === null) {
            const def = userAddresses.find((a) => a.isDefault);
            setSelectedAddressId(def ? def.addressId : userAddresses[0].addressId);
        }
    }, [userAddresses, selectedAddressId]);

    useEffect(() => {
        if (selectedAddressId && cartItems.length > 0) {
            const payload: IGetOrderCostRequest = {
                shippingAddressId: selectedAddressId,
                discountCodeApplied: null, // chỉ tính theo địa chỉ + giỏ ban đầu
                orderItems: cartItems.map((item) => ({
                    productId: item.productId,
                    quantity: item.quantity,
                })),
            };
            getOrderCost(payload).then();
        }
    }, [selectedAddressId, cartItems, getOrderCost]);

    const handleApplyDiscount = async () => {
        if (!selectedAddressId) return;
        await getOrderCost({
            shippingAddressId: selectedAddressId,
            discountCodeApplied: discountCode || null,
            orderItems: cartItems.map((item) => ({
                productId: item.productId,
                quantity: item.quantity,
            })),
        });
    };

    const handlePlaceOrder = async () => {
        if (!selectedAddressId) {
            notification.error({message: "Vui lòng chọn địa chỉ giao hàng!"});
            return;
        }
        const payload: IGetOrderCostRequest = {
            shippingAddressId: selectedAddressId,
            discountCodeApplied: discountCode || null,
            orderItems: cartItems.map((item) => ({
                productId: item.productId,
                quantity: item.quantity,
            })),
        };
        const result = await placeOrder(payload);
        if (result) {
            navigate("/my-account/orders");
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-10 text-center">
                <Empty description="Giỏ hàng trống, không thể thanh toán"/>
                <Button type="primary" onClick={() => navigate("/")} className="mt-4">
                    Về trang chủ
                </Button>
            </div>
        );
    }

    return (
        <main className="container mx-auto px-4 py-10 lg:py-10 lg:px-20 font-poppins">
            <Breadcrumb
                className="mb-8"
                items={[
                    {title: "Trang chủ", href: "/"},
                    {title: "Giỏ hàng", href: "/cart"},
                    {title: "Thanh toán"},
                ]}
            />

            <h1 className="text-3xl font-medium mb-8">Chi tiết thanh toán</h1>

            {/* 2 cột: trái (địa chỉ), phải (tóm tắt + thanh toán) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12">
                {/* Left */}
                <section className="lg:col-span-7">
                    <div className="rounded-xl border border-gray-200 bg-white p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-medium">Địa chỉ giao hàng</h2>
                            {userAddresses.length > 0 && (
                                <Button
                                    type="link"
                                    className="p-0"
                                    onClick={() => navigate("/my-account/addresses")}
                                >
                                    Quản lý sổ địa chỉ
                                </Button>
                            )}
                        </div>

                        {userAddresses.length > 0 ? (
                            <Radio.Group
                                onChange={(e) => setSelectedAddressId(e.target.value)}
                                value={selectedAddressId}
                                className="w-full"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-6 auto-rows-fr">
                                    {userAddresses.map((addr) => {
                                        const active = selectedAddressId === addr.addressId;
                                        return (
                                            <Radio
                                                key={addr.addressId}
                                                value={addr.addressId}
                                                className="!block !h-full !w-full" // label của AntD thành block + full height
                                            >
                                                <div
                                                    className={`h-full w-full rounded-md p-4 transition border ${
                                                        active
                                                            ? 'border-[#4f3f8b] ring-2 ring-[#3ea6c1]/30 bg-white'
                                                            : 'border-gray-200 hover:bg-gray-50'
                                                    }`}
                                                >
                                                    <p className="font-semibold">
                                                        {addr.recipientName}{' '}
                                                        <span
                                                            className="font-normal text-gray-500">| {addr.recipientPhoneNumber}</span>
                                                    </p>
                                                    <p className="text-sm text-gray-600 mt-1">
                                                        {addr.addressLine}, {addr.wardName}, {addr.districtName}, {addr.provinceName}
                                                    </p>
                                                    {addr.isDefault && (
                                                        <span
                                                            className="text-xs text-red-500 bg-red-50 px-2 py-1 rounded mt-2 inline-block">
                Mặc định
              </span>
                                                    )}
                                                </div>
                                            </Radio>
                                        );
                                    })}
                                </div>
                            </Radio.Group>

                        ) : (
                            <div className="text-center py-10 border border-dashed rounded">
                                <p className="text-gray-500 mb-4">Bạn chưa có địa chỉ nào.</p>
                                <Button
                                    type="primary"
                                    onClick={() => navigate("/my-account/addresses")}
                                >
                                    Thêm địa chỉ mới
                                </Button>
                            </div>
                        )}
                    </div>
                </section>

                {/* Right (sticky) */}
                <aside className="lg:col-span-5">
                    <div className="lg:sticky lg:top-24 space-y-6">
                        {/* Gói hàng theo người bán */}
                        <div className="rounded-xl border border-gray-200 bg-white p-6">
                            <h2 className="text-xl font-medium mb-6">Đơn hàng của bạn</h2>

                            {orderCost && orderCost.orderSeller && orderCost.orderSeller.length > 0 ? (
                                orderCost.orderSeller.map((sellerPackage, index) => {
                                    const itemsWithDetails = sellerPackage.sellerOrderItems.map((sItem) => {
                                        const cartDetail = cartItems.find((ci) => ci.productId === sItem.productId);
                                        return {...sItem, ...cartDetail};
                                    });

                                    return (
                                        <div key={sellerPackage.sellerId} className="mb-6 border rounded-md p-4">
                                            <p className="font-semibold">
                                                Đơn {index + 1}: Giao bởi {sellerPackage.sellerName}
                                            </p>
                                            <p className="text-sm text-gray-500 mb-3">
                                                Nhận dự kiến:{" "}
                                                {dayjs(sellerPackage.estimatedStartReceiveDate).format("DD/MM")} -{" "}
                                                {dayjs(sellerPackage.estimatedEndReceiveDate).format("DD/MM/YYYY")}
                                            </p>
                                            <div className="space-y-3">
                                                {itemsWithDetails.map((item) => (
                                                    <div key={item.productId}
                                                         className="flex items-center justify-between">
                                                        <div className="flex items-center gap-3 min-w-0">
                                                            <Avatar shape="square" src={item?.imageUrl} size={40}/>
                                                            <p className="text-sm line-clamp-1">
                                                                {item.productName} <span
                                                                className="text-gray-500">(x{item.quantity})</span>
                                                            </p>
                                                        </div>
                                                        {/* Nếu muốn hiện tổng từng dòng: */}
                                                        {/* <span className="text-sm font-medium">{formatVND((item.price || 0) * (item.quantity || 0))}</span> */}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="text-sm text-gray-500">Đang tính phí & gói hàng…</div>
                            )}

                            {/* Tính tiền */}
                            <div className="space-y-3 border-t border-b py-4 my-4">
                                <div className="flex justify-between">
                                    <span>Tạm tính:</span>
                                    <span>{orderCost ? formatVND(orderCost.price) : "---"}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Phí vận chuyển:</span>
                                    <span>{orderCost ? formatVND(orderCost.shippingFees) : "---"}</span>
                                </div>
                                <div className="flex justify-between text-green-600">
                                    <span>Giảm giá:</span>
                                    <span>
                    {orderCost && orderCost.discountedPrice > 0
                        ? `-${formatVND(orderCost.discountedPrice)}`
                        : "0₫"}
                  </span>
                                </div>
                            </div>

                            <div className="flex justify-between font-semibold text-lg mb-2">
                                <span>Tổng cộng:</span>
                                <span className="text-red-500">
                  {orderCost ? formatVND(orderCost.finalPrice) : "---"}
                </span>
                            </div>
                            <p className="text-xs text-gray-500">
                                Đã bao gồm thuế/VAT (nếu có).
                            </p>
                        </div>

                        {/* Thanh toán + Mã giảm giá */}
                        <div className="rounded-xl border border-gray-200 bg-white p-6">
                            {/*<div className="mb-6">*/}
                            {/*    <h3 className="font-medium mb-3">Phương thức thanh toán</h3>*/}
                            {/*    <Radio.Group*/}
                            {/*        onChange={(e) => setPaymentMethod(e.target.value)}*/}
                            {/*        value={paymentMethod}*/}
                            {/*        className="flex flex-col gap-2"*/}
                            {/*    >*/}
                            {/*        <Radio value="banking">Chuyển khoản ngân hàng</Radio>*/}
                            {/*        <Radio value="cod">Thanh toán khi nhận hàng (COD)</Radio>*/}
                            {/*    </Radio.Group>*/}
                            {/*</div>*/}

                            <div className="flex gap-2 mb-6">
                                <Input
                                    placeholder="Mã giảm giá"
                                    value={discountCode}
                                    onChange={(e) => setDiscountCode(e.target.value)}
                                />
                                <Button onClick={handleApplyDiscount}>Áp dụng</Button>
                            </div>

                            <Button
                                type="primary"
                                size="large"
                                block
                                onClick={handlePlaceOrder}
                                loading={isLoading}
                                disabled={!selectedAddressId || cartItems.length === 0}
                            >
                                Đặt hàng
                            </Button>

                            <div className="text-center mt-3">
                                <Link to="/cart" className="text-sm text-gray-500 hover:underline">
                                    ← Quay lại giỏ hàng
                                </Link>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default CheckoutPage;
