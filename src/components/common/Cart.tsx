import {FaCartShopping} from "react-icons/fa6";
import {Badge} from "antd";
import {Link} from "react-router-dom";
import {useSelector} from "react-redux";
import {getCartCount} from "../../store/reducers/cart.ts";

const Cart = () => {
    const cartCount = useSelector(getCartCount)
    return <Badge size={'small'} count={cartCount}>
        <Link to={'/cart'}><FaCartShopping className={'text-black size-6 cursor-pointer'}/></Link>
    </Badge>
}

export default Cart;