import React, {useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import {useNavigate} from 'react-router-dom';
import {Avatar, Breadcrumb, Button, Empty, Input, notification, Radio} from 'antd';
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
    const [discountCode, setDiscountCode] = useState('');
    const [paymentMethod, setPaymentMethod] = useState<'cod' | 'banking'>('cod');

    useEffect(() => {
        fetchCart().then();
        getUserAddresses().then();
    }, [fetchCart, getUserAddresses]);

    useEffect(() => {
        if (userAddresses.length > 0 && selectedAddressId === null) {
            const defaultAddress = userAddresses.find(addr => addr.isDefault);
            if (defaultAddress) {
                setSelectedAddressId(defaultAddress.addressId);
            } else {
                setSelectedAddressId(userAddresses[0].addressId);
            }
        }
    }, [userAddresses, selectedAddressId]);

    useEffect(() => {
        if (selectedAddressId && cartItems.length > 0) {
            const payload: IGetOrderCostRequest = {
                shippingAddressId: selectedAddressId,
                discountCodeApplied: discountCode || null,
                orderItems: cartItems.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity
                }))
            };
            getOrderCost(payload).then();
        }
    }, [selectedAddressId, cartItems, getOrderCost]);

    const handlePlaceOrder = async () => {
        if (!selectedAddressId) {
            notification.error({message: 'Vui lòng chọn địa chỉ giao hàng!'});
            return;
        }

        const payload: IGetOrderCostRequest = { // Type payload giống nhau
            shippingAddressId: selectedAddressId,
            discountCodeApplied: discountCode || null,
            orderItems: cartItems.map(item => ({
                productId: item.productId,
                quantity: item.quantity
            }))
        };

        const result = await placeOrder(payload);
        if (result) {
            // Đặt hàng thành công, chuyển hướng đến trang xác nhận hoặc lịch sử đơn hàng
            // Ví dụ: navigate(`/order-success/${result.orderId}`);
            navigate('/my-account/orders');
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <Empty description="Giỏ hàng trống, không thể thanh toán"/>
                <Button type="primary" onClick={() => navigate('/')} className="mt-4">
                    Về trang chủ
                </Button>
            </div>
        );
    }

    return (
        <main className="container mx-auto px-4 py-10 lg:py-15 lg:px-20 font-poppins">
            <Breadcrumb className="mb-8" items={[{title: "Trang chủ", href: "/"}, {
                title: "Giỏ hàng",
                href: "/cart"
            }, {title: "Thanh toán"}]}/>

            <h1 className="text-3xl font-medium mb-8">Chi tiết thanh toán</h1>

            <div className="flex flex-col lg:flex-row gap-8 xl:gap-24">
                <div className="flex-1">
                    <h2 className="text-xl font-medium mb-4">Địa chỉ giao hàng</h2>

                    {userAddresses.length > 0 ? (
                        <Radio.Group
                            onChange={e => setSelectedAddressId(e.target.value)}
                            value={selectedAddressId}
                            className="w-full !flex !flex-col !gap-4"
                        >
                            {userAddresses.map(addr => (
                                <Radio.Button
                                    key={addr.addressId}
                                    value={addr.addressId}
                                    className="!h-auto py-4 px-4 border rounded-md flex items-start !text-left w-full"
                                >
                                    <div>
                                        <p className="font-semibold">{addr.recipientName} <span
                                            className="font-normal text-gray-500">| {addr.recipientPhoneNumber}</span>
                                        </p>
                                        <p className="text-sm text-gray-600 mt-1">
                                            {addr.addressLine}, {addr.wardName}, {addr.districtName}, {addr.provinceName}
                                        </p>
                                        {addr.isDefault && <span
                                            className="text-xs text-red-500 bg-red-50 px-2 py-1 rounded mt-2 inline-block">Mặc định</span>}
                                    </div>
                                </Radio.Button>
                            ))}
                        </Radio.Group>
                    ) : (
                        <div className="text-center py-8 border border-dashed rounded">
                            <p className="text-gray-500 mb-4">Bạn chưa có địa chỉ nào.</p>
                            <Button type="primary" onClick={() => navigate('/my-account/addresses')}>Thêm địa chỉ
                                mới</Button>
                        </div>
                    )}

                    {userAddresses.length > 0 && (
                        <Button type="link" className="mt-4 p-0" onClick={() => navigate('/my-account/addresses')}>
                            Quản lý sổ địa chỉ
                        </Button>
                    )}
                </div>

                <div className="w-full lg:w-[400px] xl:w-[500px]">
                    <div className="bg-gray-50 p-6 rounded-lg">
                        <h2 className="text-xl font-medium mb-6">Đơn hàng của bạn</h2>

                        {/* <<-- THAY ĐỔI: HIỂN THỊ GÓI HÀNG THEO TỪNG NGƯỜI BÁN -->> */}
                        {orderCost && orderCost.orderSeller.map((sellerPackage, index) => {
                            // "Join" dữ liệu để lấy thông tin chi tiết sản phẩm từ giỏ hàng
                            const itemsWithDetails = sellerPackage.sellerOrderItems.map(sellerItem => {
                                const cartDetail = cartItems.find(ci => ci.productId === sellerItem.productId);
                                return {...sellerItem, ...cartDetail};
                            });

                            return (
                                <div key={sellerPackage.sellerId} className="mb-6 border rounded-md p-4 bg-white">
                                    <p className="font-semibold">Đơn {index + 1}: Giao
                                        bởi {sellerPackage.sellerName}</p>
                                    <p className="text-sm text-gray-500 mb-3">
                                        Nhận hàng dự
                                        kiến: {dayjs(sellerPackage.estimatedStartReceiveDate).format('DD/MM')} - {dayjs(sellerPackage.estimatedEndReceiveDate).format('DD/MM/YYYY')}
                                    </p>
                                    <div className="space-y-3">
                                        {itemsWithDetails.map(item => (
                                            <div key={item.productId} className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <Avatar shape="square" src={item.imageUrl} size={40}/>
                                                    <p className="text-sm line-clamp-1">{item.id} (x{item.quantity})</p>
                                                </div>
                                                {/*<span*/}
                                                {/*    className="text-sm font-medium">{formatVND(item.price * item.quantity)}</span>*/}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}

                        {/* <<-- THAY ĐỔI: CẬP NHẬT PHẦN TÍNH TIỀN -->> */}
                        <div className="space-y-3 border-t border-b py-4 my-4">
                            <div className="flex justify-between">
                                <span>Tạm tính:</span>
                                <span>{orderCost ? formatVND(orderCost.price) : '---'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Phí vận chuyển:</span>
                                <span>{orderCost ? formatVND(orderCost.shippingFees) : '---'}</span>
                            </div>
                            <div className="flex justify-between text-green-600">
                                <span>Giảm giá:</span>
                                <span>{orderCost && orderCost.discountedPrice > 0 ? `-${formatVND(orderCost.discountedPrice)}` : '0₫'}</span>
                            </div>
                        </div>

                        {/* Tổng cộng */}
                        <div className="flex justify-between font-semibold text-lg mb-6">
                            <span>Tổng cộng:</span>
                            <span className="text-red-500">{orderCost ? formatVND(orderCost.finalPrice) : '---'}</span>
                        </div>

                        {/* Phương thức thanh toán */}
                        <div className="mb-6">
                            <h3 className="font-medium mb-3">Phương thức thanh toán</h3>
                            <Radio.Group onChange={e => setPaymentMethod(e.target.value)} value={paymentMethod}
                                         className="flex flex-col gap-2">
                                <Radio value="banking">Chuyển khoản ngân hàng</Radio>
                                <Radio value="cod">Thanh toán khi nhận hàng (COD)</Radio>
                            </Radio.Group>
                        </div>

                        {/* Mã giảm giá */}
                        <div className="flex gap-2 mb-6">
                            <Input
                                placeholder="Mã giảm giá"
                                value={discountCode}
                                onChange={e => setDiscountCode(e.target.value)}
                            />
                            <Button onClick={async () => {
                                if (selectedAddressId)
                                    await getOrderCost({
                                        shippingAddressId: selectedAddressId,
                                        discountCodeApplied: discountCode || null,
                                        orderItems: cartItems.map(item => ({
                                            productId: item.productId,
                                            quantity: item.quantity
                                        }))
                                    })
                            }}>Áp dụng</Button>
                        </div>

                        {/* Nút đặt hàng */}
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
                    </div>
                </div>
            </div>
        </main>
    );
};

export default CheckoutPage;