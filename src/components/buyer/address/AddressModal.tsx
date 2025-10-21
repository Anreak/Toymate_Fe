import React, {useEffect, useState} from 'react';
import {Button, Checkbox, Form, Input, Modal, notification, Select} from 'antd';
import {useAddress} from "../../../hooks/useAddress.ts";
import type {ICreateAddressRequest, IUpdateAddressRequest, IUserAddressResponse} from "../../../types/address.type.ts";
import {useSelector} from 'react-redux';
import {getUserId} from "../../../store/reducers/auth.ts";

const {Option} = Select;

interface AddressModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialData?: (IUserAddressResponse & { id: number }) | null;
    onMutateDone: () => void;
}

const AddressModal: React.FC<AddressModalProps> = ({isOpen, onClose, initialData, onMutateDone}) => {
    const [form] = Form.useForm();
    const userId = useSelector(getUserId);

    const {
        address: addressOptions,
        getProvinces,
        getDistricts,
        getWards,
        createAddress,
        updateAddress,
        getUserAddresses
    } = useAddress();

    const [loadingProvinces, setLoadingProvinces] = useState(false);
    const [loadingDistricts, setLoadingDistricts] = useState(false);
    const [loadingWards, setLoadingWards] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            const fetchProvinces = async () => {
                setLoadingProvinces(true);
                await getProvinces();
                setLoadingProvinces(false);
            };
            fetchProvinces().then();
        }
    }, [isOpen, getProvinces]);

    useEffect(() => {
        const setupEditForm = async () => {
            if (initialData && addressOptions.provinces.length > 0) {
                if (initialData.provinceId) {
                    setLoadingDistricts(true);
                    await getDistricts(initialData.provinceId);
                    setLoadingDistricts(false);
                }
                if (initialData.districtId) {
                    setLoadingWards(true);
                    await getWards(initialData.districtId);
                    setLoadingWards(false);
                }
                form.setFieldsValue(initialData);
            } else if (!initialData) {
                form.resetFields();
            }
        };

        if (isOpen) {
            setupEditForm().then();
        }
    }, [isOpen, initialData, form, getDistricts, getWards, addressOptions.provinces]);


    const handleProvinceChange = async (provinceId: number) => {
        form.setFieldsValue({districtId: undefined, wardId: undefined});
        setLoadingDistricts(true);
        await getDistricts(provinceId);
        setLoadingDistricts(false);
    };

    const handleDistrictChange = async (districtId: number) => {
        form.setFieldsValue({wardId: undefined});
        setLoadingWards(true);
        await getWards(districtId);
        setLoadingWards(false);
    };

    const handleFinish = async (values: any) => {
        if (!userId) return;
        setIsSubmitting(true);

        try {
            if (initialData) {
                const payload: IUpdateAddressRequest = {
                    id: initialData.id,
                    userId,
                    ...values,
                    isDefault: values.isDefault || false
                };
                await updateAddress(payload);
                notification.success({message: 'Cập nhật địa chỉ thành công!'});
            } else { // Chế độ thêm mới
                const payload: ICreateAddressRequest = {
                    userId,
                    ...values,
                    isDefault: values.isDefault || false
                };
                await createAddress(payload);
                notification.success({message: 'Thêm địa chỉ mới thành công!'});
            }
            await getUserAddresses();
            onMutateDone()
            onClose();
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal
            title={initialData ? "Sửa Địa Chỉ" : "Thêm Địa Chỉ Mới"}
            open={isOpen}
            onCancel={onClose}
            footer={null}
            destroyOnClose
        >
            <Form form={form} layout="vertical" onFinish={handleFinish} initialValues={{isDefault: false}}>
                <Form.Item name="recipientName" label="Họ và Tên"
                           rules={[{required: true, message: 'Vui lòng nhập họ tên!'}]}>
                    <Input placeholder="Nguyễn Văn A"/>
                </Form.Item>
                <Form.Item name="recipientPhoneNumber" label="Số Điện Thoại"
                           rules={[{required: true, message: 'Vui lòng nhập số điện thoại!'}]}>
                    <Input placeholder="09xxxxxxxx"/>
                </Form.Item>

                {/* 2. SỬA LẠI CÁCH LẤY DỮ LIỆU CHO DROPDOWN */}
                <Form.Item name="provinceId" label="Tỉnh/Thành phố"
                           rules={[{required: true, message: 'Vui lòng chọn Tỉnh/Thành phố!'}]}>
                    <Select placeholder="Chọn Tỉnh/Thành phố" onChange={handleProvinceChange} loading={loadingProvinces}
                            showSearch
                            filterOption={(input, option) => (option?.children as unknown as string).toLowerCase().includes(input.toLowerCase())}>
                        {addressOptions.provinces?.map(p => <Option key={p.id} value={p.id}>{p.name}</Option>)}
                    </Select>
                </Form.Item>
                <Form.Item name="districtId" label="Quận/Huyện"
                           rules={[{required: true, message: 'Vui lòng chọn Quận/Huyện!'}]}>
                    <Select placeholder="Chọn Quận/Huyện" onChange={handleDistrictChange} loading={loadingDistricts}
                            disabled={!form.getFieldValue('provinceId')} showSearch
                            filterOption={(input, option) => (option?.children as unknown as string).toLowerCase().includes(input.toLowerCase())}>
                        {addressOptions.districts?.map(d => <Option key={d.id} value={d.id}>{d.name}</Option>)}
                    </Select>
                </Form.Item>
                <Form.Item name="wardId" label="Phường/Xã"
                           rules={[{required: true, message: 'Vui lòng chọn Phường/Xã!'}]}>
                    <Select placeholder="Chọn Phường/Xã" loading={loadingWards}
                            disabled={!form.getFieldValue('districtId')} showSearch
                            filterOption={(input, option) => (option?.children as unknown as string).toLowerCase().includes(input.toLowerCase())}>
                        {addressOptions.wards?.map(w => <Option key={w.id} value={w.id}>{w.name}</Option>)}
                    </Select>
                </Form.Item>

                <Form.Item name="addressLine" label="Địa chỉ cụ thể"
                           rules={[{required: true, message: 'Vui lòng nhập địa chỉ cụ thể!'}]}>
                    <Input.TextArea placeholder="Số nhà, tên đường..."/>
                </Form.Item>
                <Form.Item name="isDefault" valuePropName="checked">
                    <Checkbox>Đặt làm địa chỉ mặc định</Checkbox>
                </Form.Item>
                <Form.Item className="text-right">
                    <Button onClick={onClose} style={{marginRight: 8}}>Hủy</Button>
                    <Button type="primary" htmlType="submit" loading={isSubmitting} danger>Lưu Thay Đổi</Button>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default AddressModal;