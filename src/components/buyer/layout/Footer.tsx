import {FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter} from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-black text-white px-6 md:px-20 py-12 font-poppins">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 border-b border-gray-800 pb-10">
                {/* Subscribe */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">ToyMate</h2>
                    <p className="text-sm mb-4">Subscribe</p>
                    <p className="text-sm mb-4">Get 10% off your first order</p>
                    <div className="flex items-center border border-gray-700 rounded-md overflow-hidden">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-transparent flex-1 px-3 py-2 text-sm outline-none"
                        />
                        <button className="px-4 py-2 bg-primary hover:bg-secondary transition">
                            ➜
                        </button>
                    </div>
                </div>

                {/* Support */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Support</h2>
                    <p className="text-sm mb-2">
                        111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
                    </p>
                    <p className="text-sm mb-2">exclusive@gmail.com</p>
                    <p className="text-sm">+88015-88888-9999</p>
                </div>

                {/* Account */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Account</h2>
                    <ul className="space-y-2 text-sm">
                        <li>My Account</li>
                        <li>Login / Register</li>
                        <li>Cart</li>
                        <li>Wishlist</li>
                        <li>Shop</li>
                    </ul>
                </div>

                {/* Quick Link */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Quick Link</h2>
                    <ul className="space-y-2 text-sm">
                        <li>Privacy Policy</li>
                        <li>Terms Of Use</li>
                        <li>FAQ</li>
                        <li>Contact</li>
                    </ul>
                </div>

                {/* Download App */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Download App</h2>
                    <div className="flex gap-3 mb-4">

                        <div className="flex flex-col gap-2">
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                                alt="Google Play"
                                className="w-28"
                            />
                            <img
                                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                                alt="App Store"
                                className="w-28"
                            />
                        </div>
                    </div>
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
                © Copyright Rimel 2022. All rights reserved
            </div>
        </footer>
    );
};

export default Footer;
