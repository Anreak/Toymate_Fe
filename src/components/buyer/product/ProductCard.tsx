import {Avatar, notification, Rate} from 'antd';
import {FaCartPlus, FaEye} from 'react-icons/fa';
import {useNavigate} from 'react-router-dom';
import {formatVND} from '../../../utils/helpers.ts';
import type {IProductSummary} from '../../../types/product.type.ts';
import {useSelector} from "react-redux";
import {useCart} from "../../../hooks/useCart.ts";
import {isUserAuthenticated} from "../../../store/reducers/auth.ts";
import {getCart} from "../../../store/reducers/cart.ts";
import type {IUpdateCartRequest} from "../../../types/cart.type.ts";
import clsx from "clsx";

interface ProductCardProps {
    product: IProductSummary;
}

const ProductCard: React.FC<ProductCardProps> = ({product}) => {
    const navigate = useNavigate();
    const discountPercentage = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;
    const isAuthenticated = useSelector(isUserAuthenticated);
    const cart = useSelector(getCart)
    const {addToCart, updateCart} = useCart();

    const isOutOfStock = product.quantity <= 0;

    const handleAddToCart = async () => {
        if (isOutOfStock) return;

        if (!isAuthenticated) {
            navigate('/login');
            return
        }
        if (cart.length === 0)
            await addToCart({
                cartItems: [
                    {productId: product.id, quantity: 1}
                ]
            });
        else {
            const newCart: IUpdateCartRequest['cartItems'] = cart.some(cart => cart.productId === product.id) ?
                cart.map(item => {
                    if (item.productId === product.id)
                        return {...item, quantity: item.quantity + 1};
                    else
                        return item
                }) : [...cart, {productId: product.id, quantity: 1}];
            await updateCart({
                cartItems: [
                    ...newCart,
                ]
            })
        }
        notification.success({message: "Đã thêm sản phẩm vào giỏ hàng!"})
    }

    const productImage: string | null = product.imageUrl || (product.images.length > 0 ? product.images[0].imageUrl : null);

    return (
        <div className="w-72 flex-shrink-0 group">
            <div
                className="relative bg-gray-100 rounded overflow-hidden mb-4 aspect-square flex items-center justify-center">
                <Avatar
                    onClick={() => navigate(`/products/${product.id}`)}
                    shape="square"
                    src={productImage}
                    className={clsx(
                        '!transition-opacity !duration-300',
                        isOutOfStock && 'opacity-60'
                    )}
                    style={{fontSize: 14, backgroundColor: '#e5e7eb', color: '#4b5563', width: '100%', height: '100%'}}
                >
                    {product.name}
                </Avatar>

                {discountPercentage > 0 && (
                    <span className="absolute top-3 left-3 bg-yellow text-white text-xs px-3 py-1 rounded">
                        -{discountPercentage}%
                    </span>
                )}

                <div className="absolute top-3 right-3 flex flex-col gap-2">

                    <button
                        onClick={() => navigate(`/products/${product.id}`)}
                        className="bg-white rounded-full p-2 hover:bg-yellow-300 hover:text-white transition-colors"
                        aria-label="Xem chi tiết"
                    >
                        <FaEye/>
                    </button>
                </div>

                {!isOutOfStock && (
                    <button
                        onClick={handleAddToCart}
                        className="absolute flex items-center justify-center gap-3 bottom-0 w-full bg-blue text-white py-2 text-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                    >
                        <FaCartPlus/>
                        Thêm vào giỏ
                    </button>
                )}
            </div>

            <div>
                <h3 className="font-medium truncate">{product.name}</h3>
                <div className="flex items-center gap-3 mt-2">
                    <span className="text-blue font-medium">{formatVND(product.price)}</span>
                    {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-gray-500 line-through">{formatVND(product.originalPrice)}</span>
                    )}
                </div>

                <div className="flex items-center gap-2 mt-2">
                    <Rate allowHalf disabled defaultValue={4.5} style={{fontSize: 16}}/>
                    <span className="text-gray-500 text-sm">(đã bán {product.soldItem})</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
