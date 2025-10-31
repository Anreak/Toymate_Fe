import React, {useMemo, useState} from 'react';
import type {IProductResponse} from '../../../types/product.type';
import {message, notification, Rate, Tooltip} from 'antd';
import {FaCartPlus, FaShareAlt, FaShieldAlt, FaStore, FaTag, FaTruck, FaUndo, FaWeightHanging} from 'react-icons/fa';
import clsx from 'clsx';
import {formatVND} from '../../../utils/helpers';
import Button from "../../common/Button.tsx";

import {useNavigate} from 'react-router-dom';
import {useSelector} from 'react-redux';
import {isUserAuthenticated} from '../../../store/reducers/auth';
import {getCart} from '../../../store/reducers/cart';
import {useCart} from '../../../hooks/useCart';
import type {IUpdateCartRequest} from '../../../types/cart.type';
import SellerChip from "./SellerInfo.tsx";
import type {ISellerResponse} from "../../../types/seller.type.ts";

interface ProductInfoProps {
    product: IProductResponse;
    seller: ISellerResponse | null;
    averageRating?: number;
    totalReviews?: number;
}

const ProductInfo: React.FC<ProductInfoProps> = ({product, seller, averageRating = 0, totalReviews = 0}) => {
    const [quantity, setQuantity] = useState(1);
    const inStock = product.isAvailable && product.quantity > 0;

    const lowStock = useMemo(() => inStock && product.quantity <= 5, [inStock, product.quantity]);

    const handleIncrease = () => setQuantity(q => (q < product.quantity ? q + 1 : q));
    const handleDecrease = () => setQuantity(q => Math.max(1, q - 1));
    const handleInputQuantity = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value, 10);
        if (isNaN(value) || value < 1) setQuantity(1);
        else if (value > product.quantity) setQuantity(product.quantity);
        else setQuantity(value);
    };

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            message.success('Đã sao chép liên kết sản phẩm');
        } catch {
            message.error('Không thể sao chép liên kết');
        }
    };

    // --- Add to cart logic (tham khảo ProductCard) ---
    const navigate = useNavigate();
    const isAuthenticated = useSelector(isUserAuthenticated);
    const cart = useSelector(getCart);
    const {addToCart, updateCart} = useCart();

    const handleAddToCart = async () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        if (!inStock) {
            message.warning('Sản phẩm đã hết hàng.');
            return;
        }

        const addQty = Math.min(quantity, product.quantity);
        const existing = cart.find((c) => c.productId === product.id);
        const currentQty = existing?.quantity ?? 0;
        const nextQty = Math.min(currentQty + addQty, product.quantity);

        // Thông báo nếu số lượng vượt tồn
        if (currentQty + addQty > product.quantity) {
            message.info(`Chỉ còn ${product.quantity} sản phẩm, đã điều chỉnh số lượng phù hợp.`);
        }

        try {
            if (cart.length === 0) {
                await addToCart({
                    cartItems: [{productId: product.id, quantity: nextQty}]
                });
            } else {
                let newCart: IUpdateCartRequest['cartItems'];
                if (existing) {
                    newCart = cart.map((item) =>
                        item.productId === product.id ? {...item, quantity: nextQty} : item
                    );
                } else {
                    newCart = [...cart, {productId: product.id, quantity: addQty}];
                }
                await updateCart({cartItems: newCart});
            }
            notification.success({message: 'Đã thêm sản phẩm vào giỏ hàng!'});
        } catch (e) {
            notification.error({message: 'Thêm vào giỏ thất bại. Vui lòng thử lại.'});
        }
    };

    return (
        <div className="w-full lg:w-full">
            {/* Title + meta badges */}
            <div className="flex items-start justify-between gap-3">
                <h1 className="text-3xl font-semibold tracking-wide">{product.name}</h1>
                {!inStock && (
                    <span className="shrink-0 px-3 py-1 text-xs rounded-full bg-red-100 text-red-700 font-semibold">
            Hết hàng
          </span>
                )}
                {inStock && lowStock && (
                    <span className="shrink-0 px-3 py-1 text-xs rounded-full bg-amber-100 text-amber-700 font-semibold">
            Sắp hết ({product.quantity})
          </span>
                )}
            </div>

            {/* Rating + status */}
            <div className="flex flex-wrap items-center gap-3 my-4">
                <Rate disabled allowHalf value={averageRating} className="!text-base"/>
                <span className="text-sm text-gray-600">
          {averageRating.toFixed(1)} / 5 ({totalReviews} đánh giá)
        </span>
                <span className="text-gray-300">|</span>
                <span className={clsx(inStock ? 'text-green-600' : 'text-red-500')}>
          {inStock ? 'Còn hàng' : 'Hết hàng'}
        </span>
                <span className="text-gray-300">|</span>
                <span className="text-gray-600">Đã bán {product.soldItem || 0}</span>
            </div>

            {/* Price */}
            <p className="text-3xl mb-4 text-[#4f3f8b] font-bold">{formatVND(product.price)}</p>

            {/* Quick meta */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                    <FaTag className="opacity-70"/>
                    <span><strong>Danh mục:</strong> {product.categoryName || '—'}</span>
                </div>
                <div className="flex items-center gap-2">
                    <FaStore className="opacity-70"/>
                    <span><strong>Shop:</strong> {product.sellerName || '—'}</span>
                </div>
                <div className="flex items-center gap-2">
                    <FaWeightHanging className="opacity-70"/>
                    <span><strong>Khối lượng:</strong> {product.weight !== null ? `${product.weight} kg` : '—'}</span>
                </div>
                <div className="flex items-center gap-2">
                    <FaShieldAlt className="opacity-70"/>
                    <span><strong>Tình trạng:</strong> {product.isBanned ? 'Bị hạn chế' : 'Bình thường'}</span>
                </div>
            </div>

            {/* Description */}
            {product.description ? (
                <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
            ) : (
                <p className="text-gray-500 italic mb-6">Chưa có mô tả cho sản phẩm này.</p>
            )}

            {/* Quantity + actions */}
            <div className="flex flex-wrap items-stretch gap-4 my-6">
                <div className="flex border border-gray-300 rounded overflow-hidden">
                    <button
                        onClick={handleDecrease}
                        className="px-4 py-2 text-xl hover:bg-gray-100"
                        aria-label="Giảm số lượng"
                    >
                        −
                    </button>
                    <input
                        type="number"
                        value={quantity}
                        min={1}
                        max={product.quantity}
                        onChange={handleInputQuantity}
                        className="w-14 text-center text-lg font-medium border-l border-r border-gray-300 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        aria-label="Số lượng"
                    />
                    <button
                        onClick={handleIncrease}
                        disabled={!inStock || quantity >= product.quantity}
                        className={clsx(
                            'px-4 py-2 text-xl transition',
                            inStock && quantity < product.quantity
                                ? 'hover:bg-gray-100'
                                : 'opacity-50 cursor-not-allowed'
                        )}
                        aria-label="Tăng số lượng"
                    >
                        +
                    </button>
                </div>

                <Button
                    type="primary"
                    size="large"
                    disabled={!inStock}
                    onClick={handleAddToCart}
                    icon={<FaCartPlus/>}
                    className="!h-full !px-6 !bg-[#ffd54f] hover:!bg-[#ffca28] !text-[#1e293b] !font-bold"
                >
                    Thêm vào giỏ hàng
                </Button>


                <Tooltip title="Sao chép liên kết">
                    <Button size="large" icon={<FaShareAlt/>} className="!w-12 !h-12" onClick={copyLink}/>
                </Tooltip>
            </div>

            {/* Service info */}
            {seller?.data?.shopName && (
                <SellerChip
                    shopName={seller.data.shopName}
                    userId={seller.data.userId}
                    shopId={seller.data.id}
                />
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border rounded-lg mt-5">
                <div className="p-4 flex items-center gap-4 border-b sm:border-b-0 sm:border-r">
                    <FaTruck className="text-2xl"/>
                    <div>
                        <p className="font-medium">Mua ngay</p>
                        <p className="text-xs text-gray-500">Phí ship tính theo địa chỉ và khối lượng</p>
                    </div>
                </div>
                <div className="p-4 flex items-center gap-4">
                    <FaUndo className="text-2xl"/>
                    <div>
                        <p className="font-medium">Trả hàng miễn phí</p>
                        <p className="text-xs text-gray-500">Trong 30 ngày kể từ khi nhận hàng</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductInfo;
