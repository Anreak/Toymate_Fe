import React, {useEffect, useState} from 'react';
import {Link, useNavigate, useSearchParams} from 'react-router-dom';
import {useAuth} from "../../hooks/useAuth.ts";
import {Button, Result, Spin} from 'antd';

type VerificationStatus = 'pending' | 'success' | 'error';

const VerifyEmailPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const {verifyEmail} = useAuth();
    const [status, setStatus] = useState<VerificationStatus>('pending');

    useEffect(() => {
        const token = searchParams.get('token');
        const userId = searchParams.get('userId');

        if (!token || !userId) {
            setStatus('error');
            return;
        }

        const handleVerification = async () => {
            const success = await verifyEmail({token, userId});
            if (success) {
                setStatus('success');
                setTimeout(() => {
                    navigate('/login');
                }, 3000);
            } else {
                setStatus('error');
            }
        };

        handleVerification().then();
    }, [searchParams, verifyEmail, navigate]);

    const renderContent = () => {
        switch (status) {
            case 'pending':
                return <Spin tip="Đang xác minh tài khoản của bạn..." size="large"/>;

            case 'success':
                return (
                    <Result
                        status="success"
                        title="Xác minh email thành công!"
                        subTitle="Tài khoản của bạn đã được kích hoạt. Bạn sẽ được chuyển hướng đến trang đăng nhập trong giây lát."
                    />
                );

            case 'error':
                return (
                    <Result
                        status="error"
                        title="Xác minh thất bại"
                        subTitle="Liên kết xác minh không hợp lệ hoặc đã hết hạn. Vui lòng đăng ký lại."
                        extra={
                            <Link to="/register">
                                <Button type="primary">Quay lại trang đăng ký</Button>
                            </Link>
                        }
                    />
                );

            default:
                return null;
        }
    };


    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            {renderContent()}
        </div>
    );
};

export default VerifyEmailPage;