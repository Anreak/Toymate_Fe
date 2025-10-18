import React, {useState} from "react";
import {Form, Result} from "antd";
import {Link} from "react-router-dom";
import authBanner from "../../assets/images/auth-banner.png";
import Button from "../../components/common/Button.tsx";
import Input from "../../components/common/Input.tsx";
import {useAuth} from "../../hooks/useAuth.ts";
import type {IRegisterRequest} from "../../types/auth.type.ts";

const RegisterPage: React.FC = () => {
    const [form] = Form.useForm();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const {register, isLoading} = useAuth();

    const handleRegister = async (values: IRegisterRequest & { confirmPassword?: string }) => {
        const {confirmPassword, ...payload} = values;
        console.log(confirmPassword);
        const success = await register(payload);
        if (success) {
            setIsSubmitted(true);
        }
    };


    if (isSubmitted) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-100 font-poppins">
                <Result
                    status="success"
                    title="Đăng ký thành công!"
                    subTitle="Vui lòng kiểm tra hộp thư email và nhấn vào liên kết xác minh để kích hoạt tài khoản của bạn."
                    extra={[
                        <Button key="login" customVariant="orange" href="/login">
                            Đến trang đăng nhập
                        </Button>,
                    ]}
                />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-white font-poppins">
            <div className="w-full grid grid-cols-1 md:grid-cols-2">
                {/* Ảnh minh họa bên trái */}
                <div className="hidden md:flex items-center">
                    <img
                        src={authBanner}
                        alt="Shopping Illustration"
                        className="w-4/5 object-contain"
                    />
                </div>

                {/* Form bên phải */}
                <div className="flex flex-col justify-center px-8 sm:px-16 md:mr-20 md:-ml-20">
                    <h2 className="text-3xl font-semibold mb-8 text-gray-900">
                        Tạo tài khoản <span className="text-primary">ToyMate</span>
                    </h2>

                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleRegister}
                        className="space-y-5"
                    >
                        <Form.Item
                            name="username"
                            label="Tên người dùng"
                            rules={[{required: true, message: "Vui lòng nhập tên người dùng!"}]}
                        >
                            <Input
                                customVariant="borderBottom"
                                placeholder="Nhập tên người dùng"
                            />
                        </Form.Item>

                        <Form.Item
                            name="email"
                            label="Email"
                            rules={[
                                {required: true, message: "Vui lòng nhập email!"},
                                {type: "email", message: "Email không hợp lệ!"},
                            ]}
                        >
                            <Input
                                customVariant="borderBottom"
                                type="email"
                                placeholder="Nhập email của bạn"
                            />
                        </Form.Item>

                        <Form.Item
                            name="password"
                            label="Mật khẩu"
                            rules={[{required: true, message: "Vui lòng nhập mật khẩu!"}]}
                            hasFeedback
                        >
                            <Input
                                customVariant="borderBottom"
                                type="password"
                                placeholder="Nhập mật khẩu"
                            />
                        </Form.Item>

                        <Form.Item
                            name="confirmPassword"
                            label="Xác nhận mật khẩu"
                            dependencies={["password"]}
                            hasFeedback
                            rules={[
                                {required: true, message: "Vui lòng xác nhận mật khẩu!"},
                                ({getFieldValue}) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue("password") === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(
                                            new Error("Mật khẩu xác nhận không khớp!")
                                        );
                                    },
                                }),
                            ]}
                        >
                            <Input
                                customVariant="borderBottom"
                                type="password"
                                placeholder="Nhập lại mật khẩu"
                            />
                        </Form.Item>

                        <div className="flex items-center justify-between pt-4">
                            <Button
                                disabled={isLoading}
                                customVariant="orange"
                                htmlType="submit"
                            >
                                {isLoading ? "Đang đăng ký..." : "Đăng ký"}
                            </Button>

                            <Link
                                to="/login"
                                className="text-sm text-secondary hover:underline hover:text-primary"
                            >
                                Đã có tài khoản? Đăng nhập
                            </Link>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
