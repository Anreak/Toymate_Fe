import authBanner from "../../assets/images/auth-banner.png"
import Button from "../../components/common/Button.tsx";
import Input from "../../components/common/Input.tsx";
import {Form} from "antd";
import {useAuth} from "../../hooks/useAuth.ts";
import {Link} from "react-router-dom";

const LoginPage = () => {
    const [form] = Form.useForm();
    const {login, isLoading} = useAuth()

    const handleLogin = async (value: { email: string, password: string }) => {
        await login(value)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-white font-poppins">
            <div className="w-full grid grid-cols-1 md:grid-cols-2">
                <div className="hidden md:flex items-center">
                    <img
                        src={authBanner}
                        alt="Shopping Illustration"
                        className="w-4/5 object-contain"
                    />
                </div>

                <div className="flex flex-col justify-center px-8 sm:px-16 md:mr-20 md:-ml-20">
                    <h2 className="text-3xl font-semibold mb-8 text-gray-900">
                        Đăng nhập vào <span className="text-primary">ToyMate</span>
                    </h2>

                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleLogin}
                        className="space-y-5"
                    >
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
                        >
                            <Input
                                customVariant="borderBottom"
                                type="password"
                                placeholder="Nhập mật khẩu"
                            />
                        </Form.Item>

                        <div className="flex items-center justify-between pt-4">
                            <Button
                                disabled={isLoading}
                                customVariant="primary"
                                htmlType="submit"
                            >
                                <span className={'font-medium'}>{isLoading ? "Đang đăng nhập..." : "Đăng nhập"}</span>
                            </Button>

                            <Link
                                to={'/forgot-password'}
                                className="text-sm text-secondary hover:underline hover:text-primary"
                            >
                                Quên mật khẩu?
                            </Link>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
