import React, {useEffect, useState} from 'react';
import {useNavigate, useSearchParams} from 'react-router-dom';
import {Button, Card, Form, Input, Result, Typography} from 'antd';
import {LockOutlined} from '@ant-design/icons';
import {useAuth} from "../../hooks/useAuth.ts";

const {Title} = Typography;

const ResetPasswordPage: React.FC = () => {
    const [isSuccess, setIsSuccess] = useState(false);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const {resetPassword, isLoading} = useAuth();

    const token = searchParams.get('token');
    const userId = searchParams.get('userId');

    useEffect(() => {
        if (isSuccess) {
            const timer = setTimeout(() => {
                navigate('/login');
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [isSuccess, navigate]);

    const onFinish = async (values: { newPassword: string }) => {
        if (!token || !userId) return;

        const success = await resetPassword({
            token,
            userId,
            newPassword: values.newPassword,
        });

        if (success) {
            setIsSuccess(true);
        }
    };

    // Trường hợp link không hợp lệ hoặc đã hết hạn
    if (!token || !userId) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-100">
                <Result
                    status="error"
                    title="Liên kết không hợp lệ"
                    subTitle="Liên kết đặt lại mật khẩu của bạn không hợp lệ hoặc đã hết hạn."
                    extra={
                        <Button type="primary" onClick={() => navigate("/forgot-password")}>
                            Gửi yêu cầu mới
                        </Button>
                    }
                />
            </div>
        );
    }

    // Khi đổi mật khẩu thành công
    if (isSuccess) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-100">
                <Result
                    status="success"
                    title="Đặt lại mật khẩu thành công!"
                    subTitle="Bạn sẽ được chuyển hướng đến trang đăng nhập trong giây lát."
                />
            </div>
        );
    }

    // Giao diện nhập mật khẩu mới
    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <Card className="w-full max-w-md shadow-lg">
                <Title level={2} className="text-center">Đặt lại mật khẩu</Title>
                <Form name="reset_password" onFinish={onFinish}>
                    <Form.Item
                        name="newPassword"
                        rules={[{required: true, message: 'Vui lòng nhập mật khẩu mới!'}]}
                        hasFeedback
                    >
                        <Input.Password prefix={<LockOutlined/>} placeholder="Mật khẩu mới"/>
                    </Form.Item>
                    <Form.Item
                        name="confirm"
                        dependencies={['newPassword']}
                        hasFeedback
                        rules={[
                            {required: true, message: 'Vui lòng xác nhận mật khẩu mới!'},
                            ({getFieldValue}) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('newPassword') === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error('Hai mật khẩu bạn nhập không trùng khớp!'));
                                },
                            }),
                        ]}
                    >
                        <Input.Password prefix={<LockOutlined/>} placeholder="Xác nhận mật khẩu mới"/>
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={isLoading} className="w-full">
                            Xác nhận đặt lại mật khẩu
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default ResetPasswordPage;
