import React from 'react';
import {Link, useLocation} from 'react-router-dom';
import ManageAddressPage from './ManageAddressPage';
import clsx from 'clsx';
import EditProfilePage from "./EditProfilePage.tsx";
import OrderHistoryPage from "./OrderHistoryPage.tsx";

const MyAccountPage: React.FC = () => {
    const location = useLocation();

    const renderContent = () => {
        const path = location.pathname;

        if (path.includes('/orders')) {
            return <OrderHistoryPage/>;
        }
        if (path.includes('/addresses')) {
            return <ManageAddressPage/>;
        }
        return <EditProfilePage/>;
    };

    return (
        <main className="container mx-auto px-4 py-8 lg:py-15 lg:px-20">
            <div className="flex flex-col md:flex-row gap-16">
                <aside className="w-full md:w-1/4 sticky top-20 self-start z-0">
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-medium mb-2">Quản lý tài khoản</h3>
                            <ul className="pl-4 space-y-2">
                                <li className={clsx(location.pathname === '/my-account' && 'text-yellow')}>
                                    <Link to="/my-account">Hồ sơ của tôi</Link>
                                </li>
                                <li className={clsx(location.pathname.includes('/addresses') && 'text-yellow')}>
                                    <Link to="/my-account/addresses">Sổ địa chỉ</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-medium mb-2">Đơn hàng của tôi</h3>
                        <ul className="pl-4 space-y-2">
                            <li className={clsx(location.pathname.includes('/orders') && 'text-yellow')}>
                                <Link to="/my-account/orders">Lịch sử đơn hàng</Link>
                            </li>
                        </ul>
                    </div>
                </aside>

                <section className="flex-1 bg-white relative z-10">
                    {renderContent()}
                </section>
            </div>
        </main>
    );
};

export default MyAccountPage;