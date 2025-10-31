import Button from "../../common/Button.tsx";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { isUserAuthenticated, getRole } from "../../../store/reducers/auth.ts";
import Avatar from "../../common/Avatar.tsx";
import { FaBars, FaTimes } from "react-icons/fa";
import Cart from "../../common/Cart.tsx";
import Logo from "../../common/Logo.tsx";
import { useCart } from "../../../hooks/useCart.ts";
import { useSeller } from "../../../hooks/useSeller.ts";
import { FaMessage } from "react-icons/fa6";

interface NavItem {
    name: string;
    path: string;
}

const navItems: NavItem[] = [
    { name: "Trang chủ", path: "/" },
    { name: "Sản phẩm", path: "/products" },
    { name: "Liên hệ", path: "/contact" },

];

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const isAuthenticated = useSelector(isUserAuthenticated);
    const userRole = useSelector(getRole);
    const navigate = useNavigate();
    const { getCart } = useCart();
    const { seller, getSeller } = useSeller();

    useEffect(() => {
        if (!isAuthenticated) return;
        getCart().then();
    }, [getCart, isAuthenticated]);

    useEffect(() => {
        if (isAuthenticated && userRole === "Seller") {
            getSeller().then();
        }
    }, [isAuthenticated, userRole, getSeller]);

    const isSeller = userRole === "Seller" && seller?.data;

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `transition-colors duration-200 !leading-relaxed ${isActive ? "font-semibold border-b-2 border-white pb-1" : ""
        }`;

    const AuthButtons = () => (
        <div className="hidden lg:flex items-center space-x-6">
            <Link to="/signup" className="font-medium transition-colors duration-300">
                Đăng ký
            </Link>
            <Link to="/login">
                <Button customVariant={'primary'} className="!py-4 !px-4 !font-medium">
                    <span className={'text-[16px] font-medium'}>Đăng nhập</span>
                </Button>
            </Link>
        </div>
    );

    return <header className="fixed top-0 z-50 w-full lg:px-20 h-20 flex border-b border-gray-200 bg-white">
        <div className="container mx-auto py-2 flex justify-between items-center">
            <Logo />
            <nav className="hidden md:flex items-center space-x-8 !leading-relaxed">
                {navItems.map(navItem =>
                    <NavLink key={navItem.path} to={navItem.path} className={linkClass}>{navItem.name}</NavLink>
                )}
            </nav>
            {/*<div className="flex items-center space-x-4">*/}
            {/*    <Input*/}
            {/*        prefix={<SearchOutlined className="text-gray-400"/>}*/}
            {/*        placeholder="Search for..."*/}
            {/*        className="!rounded-full"*/}
            {/*    />*/}

            {/*</div>*/}
            <div className="hidden lg:block">
                {isAuthenticated ?
                    <div className={'flex items-center gap-6'}>
                        {!isSeller ? (
                            <Link to="/register-seller">
                                <Button customVariant={'secondary'} className="!py-2 !px-4 !font-medium">
                                    Đăng ký Seller
                                </Button>
                            </Link>
                        ) : (
                            <Button
                                customVariant={'secondary'}
                                className="!py-2 !px-4 !font-medium"
                                onClick={() => navigate('/seller/shop')}
                            >
                                Tới trang Seller
                            </Button>
                        )}
                        <Cart />
                        <Link to={'/chat'}>
                            <FaMessage className={'size-5'} />
                        </Link>
                        <Avatar />
                    </div> :
                    <AuthButtons />}
            </div>

            <div className="lg:hidden relative z-10">
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
            </div>
        </div>
        <div
            className={`lg:hidden absolute bg-white w-full bg-red transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-screen py-4' : 'max-h-0'}`}>
            <ul className="flex flex-col items-center space-y-4 ">
                {navItems.map((navItem) => (
                    <NavLink key={navItem.path} to={navItem.path} className={linkClass}>{navItem.name}</NavLink>
                ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-gray-700 flex flex-col items-center space-y-4 px-6">
                {isAuthenticated ? (
                    <>
                        {!isSeller ? (
                            <Link to="/register-seller" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                                <Button customVariant={'secondary'} className="w-full">
                                    Đăng ký Seller
                                </Button>
                            </Link>
                        ) : (
                            <Button
                                customVariant={'secondary'}
                                className="w-full"
                                onClick={() => {
                                    navigate('/seller/shop');
                                    setIsMobileMenuOpen(false);
                                }}
                            >
                                Tới trang Seller
                            </Button>
                        )}
                        <div className={'flex items-center gap-10'}>
                            <Cart />
                            <Link to={'/chat'} onClick={() => setIsMobileMenuOpen(false)}>
                                <FaMessage className={'size-5'} />
                            </Link>
                            <Avatar />
                        </div>
                    </>
                ) : (
                    <>
                        <Link to="/signup" className="w-full text-center font-medium "
                            onClick={() => setIsMobileMenuOpen(false)}>
                            Đăng ký
                        </Link>
                        <Link to="/login" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                            <Button customVariant={'primary'} className="w-full">
                                <span className={'text-[16px] font-medium'}>Đăng nhập</span>
                            </Button>
                        </Link>
                    </>
                )}
            </div>
        </div>

    </header>
};

export default Header;