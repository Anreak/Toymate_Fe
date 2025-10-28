import React, {useState} from 'react';
import {Button, Card, Form, Input, Result, Typography} from 'antd';
import {MailOutlined} from '@ant-design/icons';
import {useAuth} from "../../hooks/useAuth.ts";
import {Link, useNavigate} from 'react-router-dom';

const {Title} = Typography;

const ForgotPasswordPage: React.FC = () => {
    const navigate = useNavigate();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const {forgotPassword, isLoading} = useAuth();

    const onFinish = async (values: { email: string }) => {
        const success = await forgotPassword({email: values.email});
        if (success) {
            setIsSubmitted(true);
        }
    };

    if (isSubmitted) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-100">
                <Result
                    status="success"
                    title="Yêu cầu đặt lại mật khẩu đã được gửi thành công!"
                    subTitle="Nếu tài khoản có tồn tại, hệ thống đã gửi liên kết đặt lại mật khẩu đến email của bạn."
                    extra={[
                        <Button type="primary" key="login" onClick={() => navigate("/login")}>
                            Quay lại đăng nhập
                        </Button>,
                    ]}
                />
            </div>
        );
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <Card className="w-full max-w-md shadow-lg">
                <Title level={2} className="text-center">Quên mật khẩu</Title>
                <p className="text-center text-gray-500 mb-6">
                    Nhập địa chỉ email của bạn, chúng tôi sẽ gửi liên kết để đặt lại mật khẩu.
                </p>
                <Form name="forgot_password" onFinish={onFinish}>
                    <Form.Item
                        name="email"
                        rules={[
                            {type: 'email', message: 'Email không hợp lệ!'},
                            {required: true, message: 'Vui lòng nhập địa chỉ email!'}
                        ]}
                    >
                        <Input prefix={<MailOutlined/>} placeholder="Nhập email của bạn"/>
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={isLoading} className="w-full">
                            Gửi liên kết đặt lại mật khẩu
                        </Button>
                    </Form.Item>
                    <div className="text-center">
                        <Link to="/login">Quay lại trang đăng nhập</Link>
                    </div>
                </Form>
            </Card>
        </div>
    );
};

export default ForgotPasswordPage;
