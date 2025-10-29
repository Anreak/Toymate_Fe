import React, {useEffect, useMemo, useState} from "react";
import {useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import {Avatar, Breadcrumb, Button, Empty, InputNumber, notification, Spin,} from "antd";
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
        const updatedItems = localCartItems.map((item) =>
            item.productId === productId
                ? {...item, quantity: Math.max(1, newQuantity)}
                : item
        );
        setLocalCartItems(updatedItems);
    };

    const handleRemoveItem = async (productId: number) => {
        const updatedItems = localCartItems.filter((item) => item.productId !== productId);
        setLocalCartItems(updatedItems);

        await updateCart({cartItems: updatedItems});
        notification.success({message: "Đã xóa sản phẩm khỏi giỏ hàng!"});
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
        <main className="container mx-auto px-4 py-12 lg:px-20 font-poppins min-h-[calc(100vh-80px)]">
            <Breadcrumb
                className="mb-8"
                items={[{title: "Trang chủ", href: "/"}, {title: "Giỏ hàng"}]}
            />

            {localCartItems.length === 0 ? (
                <Empty description="Giỏ hàng của bạn đang trống 😢">
                    <Button type="primary" onClick={() => navigate("/products")}>
                        Tiếp tục mua sắm
                    </Button>
                </Empty>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Cột trái: danh sách sản phẩm + hành động */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Bảng giỏ hàng */}
                        <div className="shadow-md rounded-lg bg-white p-6 space-y-4 border border-gray-100">
                            <div
                                className="hidden md:grid grid-cols-5 gap-4 font-semibold border-b border-gray-200 pb-3">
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
                                    {/* Thông tin sản phẩm */}
                                    <div className="col-span-2 flex items-center gap-4">
                                        <div className="relative">
                                            <Avatar
                                                shape="square"
                                                src={item?.imageUrl || "https://via.placeholder.com/80x80?text=No+Image"}
                                                alt={item.productName}
                                                className="!w-16 !h-16 object-cover !rounded-md border"
                                            >
                                                {item.productName?.[0] || "P"}
                                            </Avatar>
                                            <Button
                                                icon={<CloseOutlined/>}
                                                size="small"
                                                shape="circle"
                                                danger
                                                className="!absolute !top-0 !-right-0 translate-x-[50%] -translate-y-[50%]"
                                                onClick={() => handleRemoveItem(item.productId)}
                                            />
                                        </div>
                                        <span className="font-medium line-clamp-2">{item.productName}</span>
                                    </div>

                                    {/* Giá */}
                                    <div className="hidden md:block">{formatVND(item.price)}</div>

                                    {/* Số lượng */}
                                    <div>
                                        <InputNumber
                                            min={1}
                                            value={item.quantity}
                                            onChange={(value) => handleQuantityChange(item.productId, value || 1)}
                                            className="!w-24"
                                        />
                                    </div>

                                    {/* Tạm tính */}
                                    <div className="text-right font-medium">
                                        {formatVND(item.price * item.quantity)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Hành động */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <Button size="large" onClick={() => navigate("/products")}>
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
                    </div>

                    {/* Cột phải: tóm tắt đơn hàng (sticky) */}
                    <aside className="lg:col-span-4">
                        <div className="border-2 border-gray-200 rounded-xl bg-gray-50 p-6 lg:sticky lg:top-24">
                            <h2 className="text-xl font-semibold mb-4 text-[#4f3f8b]">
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
                                    <span className="text-[#3ea6c1]">{formatVND(subtotal)}</span>
                                </div>
                            </div>

                            <Button
                                type="primary"
                                size="large"
                                block
                                className="mt-6"
                                onClick={() => navigate("/checkout")}
                            >
                                Thanh toán ngay
                            </Button>
                        </div>
                    </aside>
                </div>
            )}
        </main>
    );

};

export default CartPage;
