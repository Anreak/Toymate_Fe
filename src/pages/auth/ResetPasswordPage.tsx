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

    if (!token || !userId) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-100">
                <Result
                    status="error"
                    title="Invalid Link"
                    subTitle="The password reset link is invalid or has expired."
                    extra={<Button type="primary" onClick={() => navigate("/forgot-password")}>Request a new
                        link</Button>}
                />
            </div>
        );
    }

    if (isSuccess) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-100">
                <Result
                    status="success"
                    title="Password Reset Successfully!"
                    subTitle="You will be redirected to the login page shortly."
                />
            </div>
        );
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <Card className="w-full max-w-md shadow-lg">
                <Title level={2} className="text-center">Reset Your Password</Title>
                <Form name="reset_password" onFinish={onFinish}>
                    <Form.Item
                        name="newPassword"
                        rules={[{required: true, message: 'Please input your new password!'}]}
                        hasFeedback
                    >
                        <Input.Password prefix={<LockOutlined/>} placeholder="New Password"/>
                    </Form.Item>
                    <Form.Item
                        name="confirm"
                        dependencies={['newPassword']}
                        hasFeedback
                        rules={[
                            {required: true, message: 'Please confirm your new password!'},
                            ({getFieldValue}) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('newPassword') === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error('The two passwords that you entered do not match!'));
                                },
                            }),
                        ]}
                    >
                        <Input.Password prefix={<LockOutlined/>} placeholder="Confirm New Password"/>
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={isLoading} className="w-full">
                            Reset Password
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default ResetPasswordPage;