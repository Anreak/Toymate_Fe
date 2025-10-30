import React from 'react';
import {Avatar, Button} from 'antd';
import {useNavigate} from 'react-router-dom';
import {FaComments, FaStore} from 'react-icons/fa';
import type {ISellerData} from "../../../types/seller.type.ts";

interface SellerInfoProps {
    seller: ISellerData;
}

const SellerInfo: React.FC<SellerInfoProps> = ({seller}) => {
    const navigate = useNavigate();

    return (
        <div className="mt-12 bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="p-6 flex flex-col sm:flex-row items-start gap-6">
                {/* Phần Avatar và Tên Shop */}
                <div className="flex items-center gap-4 flex-shrink-0">
                    <Avatar
                        size={80}
                        icon={<FaStore/>}
                    />
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">{seller.shopName}</h3>
                        <p className="text-sm text-gray-500">Online 7 phút trước</p>
                        <div className="flex gap-2 mt-2">
                            <Button icon={<FaComments/>} size="small" onClick={() => {
                                if (seller.userId) {
                                    navigate('/chat', {state: {partnerId: String(seller?.userId)}});
                                }
                            }}>Chat Ngay</Button>
                            {/*<Button icon={<FaPlus/>} size="small" type="primary" ghost>Theo Dõi</Button>*/}
                        </div>
                    </div>
                </div>

                <div className="w-full sm:w-px bg-gray-200 h-px sm:h-auto self-stretch mx-4"></div>

                {/* Phần Các Chỉ Số */}
                {/*<div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-4 text-sm w-full">*/}
                {/*    <div className="flex items-center gap-2">*/}
                {/*        <FaBoxOpen className="text-red-500"/>*/}
                {/*        <p>Sản phẩm: <span className="font-semibold text-red-500">{sellerStats.products}</span></p>*/}
                {/*    </div>*/}
                {/*    <div className="flex items-center gap-2">*/}
                {/*        <FaUserFriends className="text-red-500"/>*/}
                {/*        <p>Người theo dõi: <span*/}
                {/*            className="font-semibold text-red-500">{formatNumber(sellerStats.followers)}</span></p>*/}
                {/*    </div>*/}
                {/*    <div className="flex items-center gap-2">*/}
                {/*        <FaStar className="text-red-500"/>*/}
                {/*        <p>Đánh giá: <span*/}
                {/*            className="font-semibold text-red-500">{sellerStats.rating} ({formatNumber(sellerStats.ratingCount)})</span>*/}
                {/*        </p>*/}
                {/*    </div>*/}
                {/*    <div className="flex items-center gap-2">*/}
                {/*        <FaComments className="text-red-500"/>*/}
                {/*        <p>Tỉ lệ phản hồi: <span*/}
                {/*            className="font-semibold text-red-500">{sellerStats.responseRate}%</span></p>*/}
                {/*    </div>*/}
                {/*    <div className="flex items-center gap-2">*/}
                {/*        <FaCalendarAlt className="text-red-500"/>*/}
                {/*        <p>Tham gia: <span className="font-semibold text-red-500">{sellerStats.joinDate}</span></p>*/}
                {/*    </div>*/}
                {/*</div>*/}
            </div>

            {/* Phần Các Tab Danh Mục của Shop (Tùy chọn) */}
            {/*<div className="border-t border-gray-200 px-6 py-2 flex items-center gap-6 text-sm overflow-x-auto">*/}
            {/*    <a href="#" className="font-semibold text-red-500 border-b-2 border-red-500 py-2">Dạo</a>*/}
            {/*    <a href="#" className="text-gray-600 hover:text-red-500 py-2">Sản phẩm</a>*/}
            {/*    <a href="#" className="text-gray-600 hover:text-red-500 py-2">Phụ kiện</a>*/}
            {/*    <a href="#" className="text-gray-600 hover:text-red-500 py-2">Túi & Balo</a>*/}
            {/*    /!* ... Thêm các tab khác *!/*/}
            {/*</div>*/}
        </div>
    );
};

export default SellerInfo;