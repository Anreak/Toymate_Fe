import React, { useEffect, useState } from "react";
// Thêm Select vào import
import { DatePicker, Form, Input, InputNumber, message, Modal, Space, Switch, Table, Typography, Select } from "antd"; 
import type { ColumnsType } from "antd/es/table";
import { useDiscount } from "../../hooks/useDiscount.ts";
import type { ICreateDiscountRequest, IDiscountResponse, IUpdateDiscountRequest } from "../../types/discount.type.ts";
import Button from "../../components/common/Button.tsx";
import dayjs, { Dayjs } from "dayjs";

const { Title } = Typography;
const { TextArea } = Input;
const { Option } = Select; // Thêm Option để định nghĩa các lựa chọn

interface IDiscountFormValues {
    id: number;
    code: string;
    description: string;
    discountType: string;
    value: number;
    startDate: Dayjs | null;
    endDate: Dayjs | null;
    minimumOrderAmount: number;
    maximumUses: number;
    currentUses: number;
    isActive: boolean;
}

// Sửa đổi hàm formatDate để xử lý thêm 7 giờ cho ngày kết thúc
const formatDate = (dateString: string | null | undefined, isEndDate: boolean = false): Dayjs | null => {
    if (!dateString) {
        return null;
    }
    let date = dayjs(dateString);

    // Nếu là ngày kết thúc, cộng thêm 7 giờ
    if (isEndDate) {
        date = date.add(7, 'hour');
    }
    return date;
};

const DiscountPage: React.FC = () => {
    const {
        listDiscounts,
        getListDiscounts,
        createDiscount,
        updateDiscount,
        deleteDiscount
    } = useDiscount();

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

    const [createForm] = Form.useForm<IDiscountFormValues>();
    const [updateForm] = Form.useForm<IDiscountFormValues>();

    const [selectedDiscount, setSelectedDiscount] = useState<IDiscountResponse | null>(null);

    useEffect(() => {
        getListDiscounts().then();
    }, [getListDiscounts]);

    const handleCreate = async (values: IDiscountFormValues) => {
        const formattedValues: ICreateDiscountRequest = {
            ...values,
            startDate: values.startDate ? values.startDate.toISOString() : "",
            endDate: values.endDate ? values.endDate.toISOString() : "",
        } as ICreateDiscountRequest;

        await createDiscount(formattedValues);
        message.success("Tạo mã giảm giá thành công!");
        setIsCreateModalOpen(false);
        createForm.resetFields();
        await getListDiscounts();
    };

    const handleUpdate = async (values: IDiscountFormValues) => {
        if (selectedDiscount) {
            const formattedValues: IUpdateDiscountRequest = {
                ...values,
                id: selectedDiscount.id,
                startDate: values.startDate ? values.startDate.toISOString() : "",
                endDate: values.endDate ? values.endDate.toISOString() : "",
            } as IUpdateDiscountRequest;

            await updateDiscount(formattedValues);

            message.success("Cập nhật mã giảm giá thành công!");
            setIsUpdateModalOpen(false);
            updateForm.resetFields();
            setSelectedDiscount(null);
            await getListDiscounts();
        }
    };

    const handleDelete = async (id: number) => {
        await deleteDiscount(id);
        message.success("Xóa mã giảm giá thành công!");
        await getListDiscounts();
    };

    const columns: ColumnsType<IDiscountResponse> = [
        { title: "ID", dataIndex: "id", key: "id", width: 80 },
        { title: "Mã", dataIndex: "code", key: "code", width: 120 },
        { title: "Loại", dataIndex: "discountType", key: "discountType", width: 120 },
        { title: "Giá trị", dataIndex: "value", key: "value", width: 100 },
        {
            title: "Trạng thái", dataIndex: "isActive", key: "isActive", width: 100,
            render: (isActive: boolean) => (
                <span className={isActive ? "text-green-500 font-medium" : "text-red-500 font-medium"}>
                    {isActive ? "Hoạt động" : "Tạm dừng"}
                </span>
            )
        },
        {
            title: "Hành động",
            key: "action",
            width: 200,
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        type="primary"
                        customVariant="secondary"
                        onClick={() => {
                            setSelectedDiscount(record);
                            updateForm.setFieldsValue({
                                ...record,
                                startDate: formatDate(record.startDate),
                                endDate: formatDate(record.endDate, true), // Áp dụng thêm 7 giờ
                            } as unknown as IDiscountFormValues);
                            setIsUpdateModalOpen(true);
                        }}
                    >
                        Sửa
                    </Button>
                    <Button
                        type="primary"
                        danger
                        onClick={() => handleDelete(record.id)}
                    >
                        Xóa
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <Space className="flex justify-between mb-4" style={{ width: '100%' }}>
                <Title level={3} className="text-primary">Quản lý Mã Giảm Giá</Title>
                <Button type="primary" onClick={() => {
                    setIsCreateModalOpen(true);
                    createForm.resetFields();
                }}>
                    + Thêm mã giảm giá
                </Button>
            </Space>

            <Table
                bordered
                rowKey="id"
                columns={columns}
                dataSource={listDiscounts}
                pagination={{ pageSize: 10 }}
            />

            {/* Modal Thêm mã giảm giá mới */}
            <Modal
                title="Thêm mã giảm giá mới"
                open={isCreateModalOpen}
                onCancel={() => {
                    setIsCreateModalOpen(false);
                    createForm.resetFields();
                }}
                okText="Tạo"
                cancelText="Hủy"
                onOk={() => createForm.submit()}
                destroyOnClose
            >
                <Form form={createForm} layout="vertical" onFinish={handleCreate}>
                    {/* ... các trường khác ... */}
                    <Form.Item label="Mã Giảm Giá (Code)" name="code"
                        rules={[{ required: true, message: "Vui lòng nhập mã giảm giá" }]}>
                        <Input placeholder="Ví dụ: SUMMER20" />
                    </Form.Item>
                    <Form.Item label="Giá Trị (Value)" name="value"
                        rules={[{ required: true, message: "Vui lòng nhập giá trị" }]}>
                        <InputNumber min={0} style={{ width: '100%' }} placeholder="Ví dụ: 20000 hoặc 0.1 (10%)" />
                    </Form.Item>
                    
                    {/* THAY THẾ INPUT BẰNG SELECT */}
                    <Form.Item label="Loại Giảm Giá" name="discountType"
                        rules={[{ required: true, message: "Vui lòng chọn loại giảm giá" }]}>
                        <Select placeholder="Chọn loại giảm giá">
                            <Option value="Percentage">Phần trăm (%)</Option>
                            <Option value="FixedAmount">Số tiền cố định</Option>
                            <Option value="FreeShipping">Miễn phí vận chuyển</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item label="Ngày Bắt Đầu" name="startDate"
                        rules={[{ required: true, message: "Vui lòng chọn ngày bắt đầu" }]}>
                        <DatePicker showTime style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item label="Ngày Kết Thúc" name="endDate"
                        rules={[{ required: true, message: "Vui lòng chọn ngày kết thúc" }]}>
                        <DatePicker showTime style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item label="Số Lần Dùng Tối Đa" name="maximumUses" initialValue={100}
                        valuePropName="maximumUses">
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item label="Số Tiền Đơn Hàng Tối Thiểu" name="minimumOrderAmount" initialValue={0}
                        valuePropName="minimumOrderAmount">
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item label="Mô tả" name="description">
                        <TextArea rows={2} />
                    </Form.Item>
                    <Form.Item label="Hoạt động" name="isActive" valuePropName="checked" initialValue={true}>
                        <Switch />
                    </Form.Item>
                </Form>
            </Modal>

            {/* Modal Cập nhật mã giảm giá */}
            <Modal
                title="Cập nhật mã giảm giá"
                open={isUpdateModalOpen}
                onCancel={() => {
                    setIsUpdateModalOpen(false);
                    setSelectedDiscount(null);
                    updateForm.resetFields();
                }}
                okText="Cập nhật"
                cancelText="Hủy"
                onOk={() => updateForm.submit()}
                destroyOnClose
            >
                <Form form={updateForm} layout="vertical" onFinish={handleUpdate}>
                    <Form.Item label="ID" name="id">
                        <Input disabled />
                    </Form.Item>
                    <Form.Item label="Mã Giảm Giá (Code)" name="code"
                        rules={[{ required: true, message: "Vui lòng nhập mã giảm giá" }]}>
                        <Input placeholder="Ví dụ: SUMMER20" />
                    </Form.Item>
                    <Form.Item label="Giá Trị (Value)" name="value"
                        rules={[{ required: true, message: "Vui lòng nhập giá trị" }]}>
                        <InputNumber min={0} style={{ width: '100%' }} placeholder="Ví dụ: 20000 hoặc 0.1 (10%)" />
                    </Form.Item>
                    
                    {/* THAY THẾ INPUT BẰNG SELECT */}
                    <Form.Item label="Loại Giảm Giá" name="discountType"
                        rules={[{ required: true, message: "Vui lòng chọn loại giảm giá" }]}>
                         <Select placeholder="Chọn loại giảm giá">
                            <Option value="Percentage">Phần trăm (%)</Option>
                            <Option value="FixedAmount">Số tiền cố định</Option>
                            <Option value="FreeShipping">Miễn phí vận chuyển</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item label="Ngày Bắt Đầu" name="startDate"
                        rules={[{ required: true, message: "Vui lòng chọn ngày bắt đầu" }]}>
                        <DatePicker showTime style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item label="Ngày Kết Thúc" name="endDate"
                        rules={[{ required: true, message: "Vui lòng chọn ngày kết thúc" }]}>
                        <DatePicker showTime style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item label="Số Lần Dùng Tối Đa" name="maximumUses">
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item label="Số Tiền Đơn Hàng Tối Thiểu" name="minimumOrderAmount">
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item label="Mô tả" name="description">
                        <TextArea rows={2} />
                    </Form.Item>
                    <Form.Item label="Hoạt động" name="isActive" valuePropName="checked">
                        <Switch />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default DiscountPage;