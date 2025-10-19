import React, {useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import {useNavigate} from 'react-router-dom';
import {Breadcrumb, Button, Empty, Input, InputNumber, notification, Spin} from 'antd';
import {CloseOutlined} from '@ant-design/icons';
import {getCart} from "../../store/reducers/cart.ts";
import {useCart} from "../../hooks/useCart.ts";
import type {ICartItem} from "../../types/cart.type.ts";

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
        setLocalCartItems(currentItems =>
            currentItems.map(item =>
                item.productId === productId ? {...item, quantity: Math.max(1, newQuantity)} : item
            )
        );
    };

    const handleRemoveItem = (productId: number) => {
        setLocalCartItems(currentItems =>
            currentItems.filter(item => item.productId !== productId)
        );
    }

    const handleUpdateCart = async () => {
        const payloadItems: ICartItem[] = localCartItems.map(({productId, quantity}) => ({productId, quantity}));

        await updateCart({cartItems: payloadItems});
        notification.success({message: 'Cart updated successfully!'});
    };

    // const subtotal = useMemo(() => {
    //     return localCartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    // }, [localCartItems]);

    if (isLoading && localCartItems.length === 0) {
        return <div className="flex justify-center items-center h-96"><Spin size="large"/></div>;
    }

    return (
        <main className="container mx-auto px-4 py-8">
            <Breadcrumb className="mb-8" items={[{title: 'Home', href: '/'}, {title: 'Cart'}]}/>

            {localCartItems.length === 0 ? (
                <Empty description="Your cart is empty.">
                    <Button type="primary" onClick={() => navigate('/')}>Return To Shop</Button>
                </Empty>
            ) : (
                <>
                    {/* Cart Items Table */}
                    <div className="shadow-md rounded-md p-4 space-y-4">
                        {/* Header */}
                        <div className="hidden md:grid grid-cols-4 gap-4 font-medium border-b pb-2">
                            <div className="col-span-1">Product</div>
                            <div>Price</div>
                            <div>Quantity</div>
                            <div className="text-right">Subtotal</div>
                        </div>
                        {/* Rows */}
                        {localCartItems.map(item => (
                            <div key={item.productId}
                                 className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center border-b pb-4">
                                <div className="col-span-2 md:col-span-1 flex items-center gap-4">
                                    <div className="relative">
                                        {/*<img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-contain"/>*/}
                                        <Button
                                            icon={<CloseOutlined/>}
                                            size="small" shape="circle" danger
                                            className="absolute -top-2 -right-2"
                                            onClick={() => handleRemoveItem(item.productId)}
                                        />
                                    </div>
                                    {/*<span>{item.name}</span>*/}
                                </div>
                                {/*<div className="hidden md:block">{formatVND(item.price)}</div>*/}
                                <div className="w-24">
                                    <InputNumber
                                        min={1}
                                        value={item.quantity}
                                        onChange={(value) => handleQuantityChange(item.productId, value || 1)}
                                    />
                                </div>
                                {/*<div*/}
                                {/*    className="text-right font-medium">{formatVND(item.price * item.quantity)}</div>*/}
                            </div>
                        ))}
                    </div>

                    {/* Actions and Coupon */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-6 gap-4">
                        <Button size="large" onClick={() => navigate('/')}>Return To Shop</Button>
                        <Button size="large" onClick={handleUpdateCart} loading={isLoading}>Update Cart</Button>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-start mt-8 gap-8">
                        <div className="flex gap-4 w-full md:w-auto">
                            <Input placeholder="Coupon Code" size="large" className="flex-1 md:w-64"/>
                            <Button type="primary" danger size="large">Apply Coupon</Button>
                        </div>

                        {/* Cart Totals */}
                        <div className="border-2 border-black rounded-md p-6 w-full md:w-1/3">
                            <h2 className="text-xl font-medium mb-4">Cart Total</h2>
                            <div className="space-y-3">
                                <div className="flex justify-between border-b pb-2">
                                    <span>Subtotal:</span>
                                    {/*<span>{formatVND(subtotal)}</span>*/}
                                </div>
                                <div className="flex justify-between border-b pb-2">
                                    <span>Shipping:</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex justify-between font-medium">
                                    <span>Total:</span>
                                    {/*<span>{formatVND(subtotal)}</span>*/}
                                </div>
                            </div>
                            <Button type="primary" danger size="large" block className="mt-6"
                                    onClick={() => navigate('/checkout')}>
                                Process to checkout
                            </Button>
                        </div>
                    </div>
                </>
            )}
        </main>
    );
};

export default CartPage;