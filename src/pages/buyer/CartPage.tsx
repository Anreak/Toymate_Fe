import React, {useEffect, useMemo, useState} from "react";
import {useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import {Avatar, Breadcrumb, Button, Divider, Empty, Input, InputNumber, notification, Spin,} from "antd";
import {CloseOutlined} from "@ant-design/icons";
import {getCart} from "../../store/reducers/cart.ts";
import {useCart} from "../../hooks/useCart.ts";
import type {ICartItem} from "../../types/cart.type.ts";
import {formatVND} from "../../utils/helpers.ts";

const CartPage: React.FC = () => {
    const navigate = useNavigate();
    const cartItems = useSelector(getCart);
    const {getCart: fetchCart, updateCart, isLoading} = useCart();

    const [localCartItems, setLocalCartItems] = useState<ICartItem[]>([]);

    useEffect(() => {
        fetchCart().then();
    }, [fetchCart]);

    useEffect(() => {
        setLocalCartItems(cartItems || []);
    }, [cartItems]);

    const handleQuantityChange = (productId: number, newQuantity: number) => {
        setLocalCartItems((currentItems) =>
            currentItems.map((item) =>
                item.productId === productId
                    ? {...item, quantity: Math.max(1, newQuantity)}
                    : item
            )
        );
    };

    const handleRemoveItem = (productId: number) => {
        setLocalCartItems((currentItems) =>
            currentItems.filter((item) => item.productId !== productId)
        );
    };

    const handleUpdateCart = async () => {
        const payloadItems: ICartItem[] = localCartItems

        await updateCart({cartItems: payloadItems});
        notification.success({message: "Giỏ hàng đã được cập nhật!"});
    };

    const subtotal = useMemo(() => {
        return localCartItems.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );
    }, [localCartItems]);

    if (isLoading && localCartItems.length === 0) {
        return (
            <div className="flex justify-center items-center h-96">
                <Spin size="large"/>
            </div>
        );
    }

    return (
        <main className="container mx-auto px-4 py-10 lg:px-20 font-poppins">
            <Breadcrumb
                className="mb-8"
                items={[{title: "Trang chủ", href: "/"}, {title: "Giỏ hàng"}]}
            />

            {localCartItems.length === 0 ? (
                <Empty description="Giỏ hàng của bạn đang trống 😢">
                    <Button type="primary" onClick={() => navigate("/")}>
                        Tiếp tục mua sắm
                    </Button>
                </Empty>
            ) : (
                <>
                    {/* Cart Table */}
                    <div className="shadow-md rounded-lg bg-white p-6 space-y-4 border border-gray-100">
                        <div className="hidden md:grid grid-cols-5 gap-4 font-semibold border-b border-gray-200 pb-3">
                            <div className="col-span-2">Sản phẩm</div>
                            <div>Giá</div>
                            <div>Số lượng</div>
                            <div className="text-right">Tạm tính</div>
                        </div>

                        {localCartItems.map((item) => (
                            <div
                                key={item.productId}
                                className="grid grid-cols-2 md:grid-cols-5 gap-4 items-center py-3 border-b border-gray-200 hover:bg-gray-50 transition-colors"
                            >
                                {/* Product info */}
                                <div className="col-span-2 flex items-center gap-4">
                                    <div className="relative">
                                        <Avatar
                                            shape="square"
                                            src={
                                                item?.imageUrl ||
                                                "https://via.placeholder.com/80x80?text=No+Image"
                                            }
                                            alt={item.productName}
                                            className="!w-16 !h-16 object-cover !rounded-0 border"
                                        >{item.productName.charAt(0)}</Avatar>
                                        <Button
                                            icon={<CloseOutlined/>}
                                            size="small"
                                            shape="circle"
                                            danger
                                            className="!absolute !top-0 !-right-0 translate-x-[50%] -translate-y-[50%]"
                                            onClick={() => handleRemoveItem(item.productId)}
                                        />
                                    </div>
                                    <span className="font-medium">{item.productName}</span>
                                </div>

                                <div className="hidden md:block">{formatVND(item.price)}</div>

                                <div>
                                    <InputNumber
                                        min={1}
                                        value={item.quantity}
                                        onChange={(value) =>
                                            handleQuantityChange(item.productId, value || 1)
                                        }
                                    />
                                </div>

                                <div className="text-right font-medium">
                                    {formatVND(item.price * item.quantity)}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-6 gap-4">
                        <Button size="large" onClick={() => navigate("/")}>
                            ← Tiếp tục mua sắm
                        </Button>
                        <Button
                            size="large"
                            onClick={handleUpdateCart}
                            loading={isLoading}
                            type="primary"
                        >
                            Cập nhật giỏ hàng
                        </Button>
                    </div>

                    <Divider/>

                    {/* Coupon + Total */}
                    <div className="flex flex-col md:flex-row justify-between items-start mt-8 gap-8">
                        {/* Coupon */}
                        <div className="flex gap-4 w-full md:w-auto">
                            <Input
                                placeholder="Mã giảm giá"
                                size="large"
                                className="flex-1 md:w-64"
                            />
                            <Button type="primary" danger size="large">
                                Áp dụng
                            </Button>
                        </div>

                        {/* Cart Total */}
                        <div className="border-2 border-gray-200 rounded-lg p-6 w-full md:w-1/3 bg-gray-50">
                            <h2 className="text-xl font-semibold mb-4 text-primary">
                                Tổng đơn hàng
                            </h2>
                            <div className="space-y-3">
                                <div className="flex justify-between border-b pb-2">
                                    <span>Tạm tính:</span>
                                    <span>{formatVND(subtotal)}</span>
                                </div>
                                <div className="flex justify-between border-b pb-2">
                                    <span>Phí giao hàng:</span>
                                    <span>Miễn phí</span>
                                </div>
                                <div className="flex justify-between font-semibold text-lg">
                                    <span>Tổng cộng:</span>
                                    <span className="text-primary">{formatVND(subtotal)}</span>
                                </div>
                            </div>

                            <Button
                                type="primary"
                                danger
                                size="large"
                                block
                                className="mt-6"
                                onClick={() => navigate("/checkout")}
                            >
                                Thanh toán ngay
                            </Button>
                        </div>
                    </div>
                </>
            )}
        </main>
    );
};

export default CartPage;
