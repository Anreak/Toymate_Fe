import React, {useState} from 'react';
import type {IProductResponse} from '../../../types/product.type';
import {Rate} from 'antd';
import {FaHeart, FaTruck, FaUndo} from 'react-icons/fa';
import clsx from 'clsx';
import {formatVND} from '../../../utils/helpers';
import Button from "../../common/Button.tsx";

interface ProductInfoProps {
    product: IProductResponse;
    averageRating?: number;
    totalReviews?: number;
}

const ProductInfo: React.FC<ProductInfoProps> = ({product, averageRating, totalReviews}) => {
    const [quantity, setQuantity] = useState(1);

    const handleIncrease = () => {
        setQuantity((q) => (q < product.quantity ? q + 1 : q));
    };

    const handleDecrease = () => {
        setQuantity((q) => Math.max(1, q - 1));
    };

    const handleInputQuantity = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value, 10);

        if (isNaN(value) || value < 1) {
            setQuantity(1);
        } else if (value > product.quantity) {
            setQuantity(product.quantity);
        } else {
            setQuantity(value);
        }
    };


    return (
        <div className="w-full lg:w-1/2">
            <h1 className="text-3xl font-semibold tracking-wide">{product.name}</h1>

            <div className="flex items-center gap-4 my-4">
                <Rate disabled defaultValue={averageRating} allowHalf/>
                <span className="text-sm text-gray-600">
                    {averageRating?.toFixed(1) || 0} / 5 ({totalReviews} đánh giá)
                </span>
                <span className="text-gray-300">|</span>
                <span className={clsx(product.isAvailable ? 'text-green-500' : 'text-red-500')}>
          {product.isAvailable ? 'Còn hàng' : 'Hết hàng'}
        </span>
            </div>

            <p className="text-3xl mb-4">{formatVND(product.price)}</p>
            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            <div className="flex items-center gap-4 my-6">
                <div className="flex border border-gray-400 rounded">
                    <button
                        onClick={handleDecrease}
                        className="px-4 py-2 text-2xl hover:bg-yellow-500 hover:text-white rounded-l"
                    >
                        -
                    </button>
                    <input
                        type="number"
                        value={quantity}
                        onChange={handleInputQuantity}
                        className="!w-10 text-center text-xl font-medium border-l border-r border-gray-400 outline-none"
                    />
                    <button
                        onClick={handleIncrease}
                        disabled={quantity >= product.quantity} // ✅ Disable nút khi đạt giới hạn
                        className={clsx(
                            'px-4 py-2 text-2xl rounded-r transition',
                            quantity < product.quantity
                                ? 'hover:bg-yellow-500 hover:text-white'
                                : 'opacity-50 cursor-not-allowed'
                        )}
                    >
                        +
                    </button>
                </div>

                <Button type="primary" size="large" className="flex-1 !h-full !text-blue-900 !font-bold">
                    Mua ngay
                </Button>
                <Button size="large" icon={<FaHeart/>} className="!w-12 !h-12"/>
            </div>

            <div className="border rounded mt-8">
                <div className="p-4 flex items-center gap-4 border-b">
                    <FaTruck className="text-2xl"/>
                    <div>
                        <p className="font-medium">Giao hàng miễn phí</p>
                        <p className="text-xs text-gray-500">
                            Nhập mã vùng để kiểm tra khả năng giao hàng
                        </p>
                    </div>
                </div>
                <div className="p-4 flex items-center gap-4">
                    <FaUndo className="text-2xl"/>
                    <div>
                        <p className="font-medium">Trả hàng miễn phí</p>
                        <p className="text-xs text-gray-500">
                            Miễn phí trả hàng trong 30 ngày kể từ khi nhận hàng
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductInfo;
