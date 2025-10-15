import {FaCartShopping} from "react-icons/fa6";
import {Badge} from "antd";
import {Link} from "react-router-dom";

const Cart = () => {

    console.log()
    return <Badge size={'small'} count={0}>
        <Link to={'/cart'}><FaCartShopping className={'text-white size-6 cursor-pointer'}/></Link>
    </Badge>
}

export default Cart;