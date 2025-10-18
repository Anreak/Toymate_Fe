import React, {useState} from 'react';
import {Button, Card, Form, Input, Result, Typography} from 'antd';
import {MailOutlined} from '@ant-design/icons';
import {useAuth} from "../../hooks/useAuth.ts";
import {Link, useNavigate} from 'react-router-dom';

const {Title} = Typography;

const ForgotPasswordPage: React.FC = () => {
    const navigate = useNavigate()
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
                    title="Request Sent Successfully!"
                    subTitle="If an account with that email exists, we have sent a password reset link to it."
                    extra={[
                        <Button type="primary" key="login" onClick={() => navigate("/login")}>
                            Back to Login
                        </Button>,
                    ]}
                />
            </div>
        );
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <Card className="w-full max-w-md shadow-lg">
                <Title level={2} className="text-center">Forgot Password</Title>
                <p className="text-center text-gray-500 mb-6">
                    Enter your email and we'll send you a link to reset your password.
                </p>
                <Form name="forgot_password" onFinish={onFinish}>
                    <Form.Item
                        name="email"
                        rules={[
                            {type: 'email', message: 'The input is not a valid E-mail!'},
                            {required: true, message: 'Please input your E-mail!'}
                        ]}
                    >
                        <Input prefix={<MailOutlined/>} placeholder="Email"/>
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={isLoading} className="w-full">
                            Send Reset Link
                        </Button>
                    </Form.Item>
                    <div className="text-center">
                        <Link to="/login">Back to Login</Link>
                    </div>
                </Form>
            </Card>
        </div>
    );
};

export default ForgotPasswordPage;