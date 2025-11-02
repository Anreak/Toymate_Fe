import React from "react";
import {Avatar, Button} from "antd";
import {FaBoxOpen, FaCalendarAlt, FaComments} from "react-icons/fa";
import {useNavigate} from "react-router-dom";
import type {ISellerData} from "../../../types/seller.type";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import 'dayjs/locale/vi';

dayjs.extend(relativeTime);
dayjs.locale('vi');

type Props = {
    seller: ISellerData;
    totalProducts?: number;
    className?: string;
};

const SellerInfo: React.FC<Props> = ({seller, totalProducts, className}) => {
    const navigate = useNavigate();

    const joinDate = dayjs(seller.createdAt).fromNow();

    return (
        <div className={`bg-white rounded-lg border border-gray-200 shadow-sm ${className ?? ""}`}>
            <div className="p-6 flex flex-col sm:flex-row items-start gap-6 relative bg-gray-50/50">
                <div className="flex items-center gap-4 flex-shrink-0">
                    <Avatar
                        size={80}
                        className="!bg-blue-100 !text-blue-600 border-2 border-white shadow-md"
                    >
                        {seller.shopName.charAt(0)}
                    </Avatar>
                    <div>
                        <h3 className="text-xl font-bold text-gray-800">{seller.shopName}</h3>
                        <p className="text-sm text-gray-500 mt-1">{seller.description}</p>
                        <div className="flex gap-2 mt-3">
                            <Button
                                icon={<FaComments/>}
                                onClick={() => navigate("/chat", {
                                    state: {
                                        partnerId: String(seller.userId),
                                        partnerName: seller.shopName,
                                    }
                                })}
                            >
                                Chat Ngay
                            </Button>
                        </div>
                    </div>
                </div>

                <div
                    className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-4 text-sm w-full mt-4 sm:mt-0 sm:border-l sm:pl-8 border-gray-200">
                    <div className="flex items-center gap-2">
                        <FaBoxOpen className="text-red-500"/>
                        <p>Sản phẩm: <span className="font-semibold text-red-500">{totalProducts ?? 'N/A'}</span></p>
                    </div>
                    <div className="flex items-center gap-2">
                        <FaCalendarAlt className="text-red-500"/>
                        <p>Tham gia: <span className="font-semibold text-red-500">{joinDate}</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SellerInfo;