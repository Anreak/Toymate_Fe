import {FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter} from "react-icons/fa";
import Logo from "../../common/Logo.tsx";
import {Link} from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-black text-white px-6 md:px-20 py-12 font-poppins">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 border-b border-gray-800 pb-10">
                {/* Subscribe */}
                <div className="flex items-start gap-2">
                    <Logo/>
                    <h2 className="text-xl font-semibold mb-4">ToyMate</h2>
                </div>


                {/* Account */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Account</h2>
                    <ul className="space-y-2 text-sm">
                        <li><Link to={"/my-account"}>Hồ sơ của tôi</Link></li>
                        <li><Link to={"/login"}>Đăng nhập</Link> / <Link to={"/signup"}>Đăng ký</Link></li>
                        <li><Link to={"/cart"}>Giỏ hàng</Link></li>
                    </ul>
                </div>

                {/* Quick Link */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Quick Link</h2>
                    <ul className="space-y-2 text-sm">
                        <li><Link to={"/contact"}>Liên hệ</Link></li>
                    </ul>
                </div>

                {/* Download App */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Theo dõi chúng tôi</h2>

                    <div className="flex gap-4 text-lg">
                        <FaFacebookF className="hover:text-secondary cursor-pointer"/>
                        <FaTwitter className="hover:text-secondary cursor-pointer"/>
                        <FaInstagram className="hover:text-secondary cursor-pointer"/>
                        <FaLinkedinIn className="hover:text-secondary cursor-pointer"/>
                    </div>
                </div>
            </div>

            {/* Bottom copyright */}
            <div className="text-center text-gray-500 text-sm pt-6">
                © Copyright 2025. All rights reserved
            </div>
        </footer>
    );
};

export default Footer;
