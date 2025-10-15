import authBanner from "../../assets/images/auth-banner.png"
import Button from "../../components/common/Button.tsx";
import Input from "../../components/common/Input.tsx";
import {Form} from "antd";
import FormItem from "antd/es/form/FormItem";
import {useAuth} from "../../hooks/useAuth.ts";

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

                    <Form form={form} onFinish={handleLogin} className="space-y-5">
                        <FormItem>
                            <Input
                                customVariant={'borderBottom'}
                                label={'Email'}
                                type="text"
                                placeholder="Email"
                            />
                        </FormItem>
                        <FormItem>
                            <Input
                                customVariant={'borderBottom'}
                                label={'Mật khẩu'}
                                type="password"
                                placeholder="Mật khẩu"
                            />
                        </FormItem>

                        <FormItem>
                            <div className="flex items-center justify-between pt-4">
                                <Button
                                    disabled={isLoading}
                                    customVariant={'orange'}
                                    htmlType="submit"
                                >
                                    Đăng nhập
                                </Button>
                                <a
                                    href="#"
                                    className="!text-red-500 text-sm hover:!underline hover:!text-red-600"
                                >
                                    Forget Password?
                                </a>
                            </div>
                        </FormItem>
                    </Form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
