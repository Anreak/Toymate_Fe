import React, {useEffect, useState} from 'react';
import {Button, Form, Input, notification, Spin} from 'antd';
import {useUser} from "../../hooks/useUser.ts";
import {useAuth} from "../../hooks/useAuth.ts";
import type {IUpdateProfileRequest} from "../../types/user.type.ts";
import type {IUpdatePasswordRequest} from "../../types/auth.type.ts";

const EditProfilePage: React.FC = () => {
    const [profileForm] = Form.useForm();
    const [passwordForm] = Form.useForm();

    const {getUserProfile, updateUserProfile} = useUser();
    const {updatePassword, isLoading: isAuthLoading} = useAuth();

    const [isProfileLoading, setIsProfileLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            setIsProfileLoading(true);
            try {
                const profileData = await getUserProfile();
                if (profileData) {
                    profileForm.setFieldsValue({
                        userName: profileData.userName,
                        email: profileData.email,
                        phoneNumber: profileData.phoneNumber,
                    });
                }
            } finally {
                setIsProfileLoading(false);
            }
        };
        fetchProfile().then();
    }, [getUserProfile, profileForm]);

    const onFinishProfile = async (values: {
        username: string,
        email: string,
        phoneNumber: string
    }) => {
        const payload: IUpdateProfileRequest = {
            username: values.username,
            email: values.email,
            phoneNumber: values.phoneNumber,
        };

        await updateUserProfile(payload);
        notification.success({message: 'Cập nhật hồ sơ thành công!'});
    };

    const onFinishPassword = async (values: IUpdatePasswordRequest) => {
        const payload: IUpdatePasswordRequest = {
            oldPassword: values.oldPassword,
            newPassword: values.newPassword,
        };
        await updatePassword(payload);
        notification.success({message: 'Thay đổi mật khẩu thành công!'});
        passwordForm.resetFields();
    };

    return (
        <Spin spinning={isProfileLoading} tip="Đang tải dữ liệu...">
            <div className="w-full">
                <h1 className="text-2xl font-semibold text-red-500 mb-6">Chỉnh Sửa Hồ Sơ</h1>

                <Form form={profileForm} layout="vertical" onFinish={onFinishProfile}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                        <Form.Item name="userName" label="Tên"
                                   rules={[{required: true, message: 'Vui lòng nhập tên!'}]}>
                            <Input placeholder="Nguyễn Văn A"/>
                        </Form.Item>
                        <Form.Item name="email" label="Email"
                                   rules={[{required: true, type: 'email', message: 'Email không hợp lệ!'}]}>
                            <Input placeholder="email@example.com"/>
                        </Form.Item>
                        <Form.Item name="phoneNumber" label="Số điện thoại">
                            <Input placeholder="09xxxxxxxx"/>
                        </Form.Item>
                    </div>
                    <Form.Item className="text-right">
                        <Button type="primary" htmlType="submit" danger loading={isAuthLoading}>
                            Lưu Thay Đổi
                        </Button>
                    </Form.Item>
                </Form>

                <hr className="my-8"/>

                <h2 className="text-xl font-medium mb-4">Thay Đổi Mật Khẩu</h2>
                <Form form={passwordForm} layout="vertical" onFinish={onFinishPassword}>
                    <Form.Item name="oldPassword" label="Mật khẩu hiện tại"
                               rules={[{required: true, message: 'Vui lòng nhập mật khẩu hiện tại!'}]}>
                        <Input.Password/>
                    </Form.Item>
                    <Form.Item name="newPassword" label="Mật khẩu mới"
                               rules={[{required: true, message: 'Vui lòng nhập mật khẩu mới!'}]}>
                        <Input.Password/>
                    </Form.Item>
                    <Form.Item
                        name="confirmPassword"
                        label="Xác nhận mật khẩu mới"
                        dependencies={['newPassword']}
                        hasFeedback
                        rules={[
                            {required: true, message: 'Vui lòng xác nhận mật khẩu mới!'},
                            ({getFieldValue}) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('newPassword') === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error('Mật khẩu xác nhận không khớp!'));
                                },
                            }),
                        ]}
                    >
                        <Input.Password/>
                    </Form.Item>
                    <Form.Item className="text-right">
                        <Button type="primary" htmlType="submit" danger loading={isAuthLoading}>
                            Đổi Mật Khẩu
                        </Button>
                    </Form.Item>
                </Form>
            </div>
        </Spin>
    );
};

export default EditProfilePage;