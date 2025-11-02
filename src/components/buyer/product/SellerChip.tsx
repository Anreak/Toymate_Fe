import React from "react";
import {Button} from "antd";
import {FaBoxOpen, FaComments, FaStore} from "react-icons/fa";
import {useNavigate} from "react-router-dom";

type Props = {
    shopName?: string;
    userId?: string | number;
    shopId?: string | number;
    totalProducts?: number;
    className?: string;
};

const SellerChip: React.FC<Props> = ({shopName, userId, shopId, totalProducts, className}) => {
    const navigate = useNavigate();
    if (!shopName) return null;

    return (
        <div
            className={`flex items-center justify-between rounded-xl border border-gray-200 bg-white/70 px-6 py-4 shadow-sm ${className ?? ""}`}>
            <div className="flex items-center gap-4">
                <span className="p-4 rounded-full bg-gradient-to-br from-[#4f3f8b]/10 to-[#3ea6c1]/10 text-[#4f3f8b]">
                    <FaStore size={24}/>
                </span>
                <div className="leading-tight">
                    <div className="text-sm text-gray-500">Gian hàng</div>
                    <button
                        onClick={() => shopId && navigate(`/shop/${shopId}`)}
                        className="text-lg font-bold text-gray-900 hover:text-[#3ea6c1]"
                    >
                        {shopName}
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-6">
                {/* Hiển thị tổng số sản phẩm */}
                {totalProducts !== undefined && (
                    <div className="flex items-center gap-2 text-gray-600">
                        <FaBoxOpen className="text-[#3ea6c1]"/>
                        <div className="text-xs">Sản phẩm:</div>
                        <div>
                            <div className="font-semibold">{totalProducts}</div>
                        </div>
                    </div>
                )}

                {/* Nút Chat */}
                {userId && (
                    <Button
                        size="middle"
                        icon={<FaComments/>}
                        onClick={() => navigate("/chat", {state: {partnerId: String(userId), partnerName: shopName,}})}
                    >
                        Chat
                    </Button>
                )}
            </div>
        </div>
    );
};

export default SellerChip;