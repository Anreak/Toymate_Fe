import {Link} from "react-router-dom"
import {FiArrowRight, FiChevronRight as ChevronRight, FiZap as Zap} from "react-icons/fi";
import {HiSparkles as Sparkles} from "react-icons/hi2";

export function HeroBanner() {
    return (
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-20">
                <div
                    className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fillRule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fillOpacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2730%22 r=%272%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
            </div>

            {/* Animated Background Elements */}
            <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div
                className="absolute -bottom-20 -left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"
                style={{animationDelay: "1s"}}
            ></div>

            <div className="relative z-10 container mx-auto px-4 lg:px-20 py-20 lg:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                        {/* Badge */}
                        <div
                            className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium hover:bg-white/20 transition-all">
                            <Sparkles className="h-4 w-4 mr-2"/>
                            <span>Chào mừng bạn đến với cửa hàng của chúng tôi</span>
                        </div>

                        {/* Main Heading */}
                        <div className="space-y-6">
                            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                                Khám phá những
                                <span
                                    className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-100 to-yellow-200">
                  Sản phẩm tuyệt vời
                </span>
                                cho cuộc sống của bạn
                            </h1>
                            <p className="text-xl text-blue-100 leading-relaxed max-w-lg">
                                Chúng tôi mang đến những sản phẩm chất lượng cao với giá cả hợp lý, được lựa chọn kỹ
                                lưỡng để phục vụ
                                nhu cầu của bạn.
                            </p>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link
                                to="/products"
                                className="group inline-flex items-center justify-center px-8 py-4 bg-yellow-400 text-blue-600 font-bold rounded-lg hover:bg-yellow-300 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-2xl"
                            >
                                Khám phá ngay
                                <FiArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform"/>
                            </Link>

                            <button
                                className="group inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/20">
                                Xem thêm
                                <ChevronRight className="ml-2 h-5 w-5"/>
                            </button>
                        </div>

                        {/* Trust Indicators */}
                        <div className="flex items-center gap-8 pt-8 border-t border-white/20">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-yellow-300">10K+</div>
                                <div className="text-sm text-blue-100">Khách hàng hạnh phúc</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-yellow-300">5★</div>
                                <div className="text-sm text-blue-100">Đánh giá trung bình</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-yellow-300">24/7</div>
                                <div className="text-sm text-blue-100">Hỗ trợ khách hàng</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative">
                        <div
                            className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20">
                            <div
                                className="aspect-square bg-gradient-to-br from-yellow-200 to-pink-200 rounded-xl overflow-hidden">
                                <img
                                    src="/featured-product.jpg"
                                    alt="Featured Products"
                                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            {/* Floating Card */}
                            <div className="absolute -bottom-4 -left-4 bg-white rounded-lg p-4 shadow-xl">
                                <div className="flex items-center gap-2 mb-2">
                                    <Zap className="h-5 w-5 text-yellow-500"/>
                                    <span className="font-bold text-gray-900">Flash Sale</span>
                                </div>
                                <p className="text-sm text-gray-600">Giảm giá lên đến 50%</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}