import React from "react";
import {Button} from "antd";
import {FaComments, FaStore} from "react-icons/fa";
import {useNavigate} from "react-router-dom";

type Props = {
    shopName?: string;
    userId?: string | number;
    shopId?: string | number;
    className?: string;
};

const SellerChip: React.FC<Props> = ({shopName, userId, shopId, className}) => {
    const navigate = useNavigate();
    if (!shopName) return null;

    return (
        <div
            className={`flex items-center justify-between rounded-xl border border-gray-200 bg-white/70 px-4 py-3 shadow-sm ${className ?? ""}`}>
            <div className="flex items-center gap-3">
        <span className="p-2 rounded-lg bg-gradient-to-br from-[#4f3f8b]/10 to-[#3ea6c1]/10 text-[#4f3f8b]">
          <FaStore/>
        </span>
                <div className="leading-tight">
                    <div className="text-xs text-gray-500">Bán bởi</div>
                    <button
                        onClick={() => shopId && navigate(`/shop/${shopId}`)}
                        className="font-semibold text-gray-900 hover:text-[#3ea6c1]"
                    >
                        {shopName}
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-2">
                {userId && (
                    <Button
                        size="small"
                        icon={<FaComments/>}
                        onClick={() => navigate("/chat", {state: {partnerId: String(userId)}})}
                    >
                        Chat
                    </Button>
                )}
                
            </div>
        </div>
    );
};

export default SellerChip;
