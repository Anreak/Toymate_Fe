import React, {useEffect, useState} from "react";
import {DatePicker, Form, Input, InputNumber, message, Modal, Space, Switch, Table, Typography} from "antd";
import type {ColumnsType} from "antd/es/table";
import {useDiscount} from "../../hooks/useDiscount.ts";
import type {ICreateDiscountRequest, IDiscountResponse, IUpdateDiscountRequest} from "../../types/discount.type.ts";
import Button from "../../components/common/Button.tsx";
import dayjs, {Dayjs} from "dayjs"; // Vẫn cần Day.js cho DatePicker

const {Title} = Typography;
const {TextArea} = Input;

// --- Định nghĩa Kiểu dữ liệu cho Form (Để giải quyết lỗi TypeScript) ---
// Tách biệt kiểu dữ liệu của Form (Dayjs) với kiểu dữ liệu của API (string)
interface IDiscountFormValues {
    id: number;
    code: string;
    description: string;
    discountType: string;
    value: number;
    startDate: Dayjs | null; // Kiểu cho DatePicker
    endDate: Dayjs | null;   // Kiểu cho DatePicker
    minimumOrderAmount: number;
    maximumUses: number;
    currentUses: number;
    isActive: boolean;
}

// --- Hàm tiện ích formatDate thủ công ---
/**
 * Chuyển đổi chuỗi ISO từ API thành đối tượng Day.js hoặc null.
 * @param dateString Chuỗi ngày tháng ISO (string)
 */
const formatDate = (dateString: string | null | undefined): Dayjs | null => {
    if (!dateString) {
        return null;
    }
    return dayjs(dateString);
};

const DiscountPage: React.FC = () => {
    // 1. Khởi tạo Hooks và State
    const {
        listDiscounts,
        getListDiscounts,
        createDiscount,
        updateDiscount,
        deleteDiscount
    } = useDiscount();

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

    // Áp dụng IDiscountFormValues cho Form Hooks
    const [createForm] = Form.useForm<IDiscountFormValues>();
    const [updateForm] = Form.useForm<IDiscountFormValues>();

    const [selectedDiscount, setSelectedDiscount] = useState<IDiscountResponse | null>(null);

    // 2. Tải dữ liệu khi component được mount
    useEffect(() => {
        getListDiscounts().then();
    }, [getListDiscounts]);

    // --- Logic Xử lý CRUD ---

    const handleCreate = async (values: IDiscountFormValues) => {
        // Chuyển đổi Day.js Object sang chuỗi ISO 8601 (String) cho API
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
            // Chuyển đổi Day.js Object sang chuỗi ISO 8601 (String) cho API
            const formattedValues: IUpdateDiscountRequest = {
                ...values,
                id: selectedDiscount.id,
                startDate: values.startDate ? values.startDate.toISOString() : "",
                endDate: values.endDate ? values.endDate.toISOString() : "",
            } as IUpdateDiscountRequest;

            await updateDiscount(formattedValues);

            setIsUpdateModalOpen(false);
            updateForm.resetFields();
            setSelectedDiscount(null);
            await getListDiscounts(); // Đã sửa lỗi gọi nhầm hàm
        }
    };

    const handleDelete = async (id: number) => {
        await deleteDiscount(id);
        message.success("Xóa mã giảm giá thành công!");
        await getListDiscounts(); // Đã sửa lỗi gọi nhầm hàm
    };

    // --- Định nghĩa Cột Bảng ---

    const columns: ColumnsType<IDiscountResponse> = [
        {title: "ID", dataIndex: "id", key: "id", width: 80},
        {title: "Mã", dataIndex: "code", key: "code", width: 120},
        {title: "Loại", dataIndex: "discountType", key: "discountType", width: 120},
        {title: "Giá trị", dataIndex: "value", key: "value", width: 100},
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
                        onClick={() => {
                            setSelectedDiscount(record);
                            // SỬ DỤNG HÀM FORMAT THỦ CÔNG: String API -> Dayjs|null cho Form
                            updateForm.setFieldsValue({
                                ...record,
                                startDate: formatDate(record.startDate),
                                endDate: formatDate(record.endDate),
                            } as unknown as IDiscountFormValues); // Ép kiểu cho AntD
                            setIsUpdateModalOpen(true);
                        }}
                    >
                        Chi tiết/Sửa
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

    // --- JSX Render ---
    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <Space className="flex justify-between mb-4">
                <Title level={3} className="text-primary">Quản lý Mã Giảm Giá</Title>
                <Button type="primary" onClick={() => {
                    setIsCreateModalOpen(true);
                    createForm.resetFields(); // Đảm bảo form reset khi mở
                }}>
                    + Thêm mã giảm giá
                </Button>
            </Space>

            <Table
                bordered
                rowKey="id"
                columns={columns}
                dataSource={listDiscounts}
                pagination={{pageSize: 10}}
            />

            {/* Modal Thêm mới */}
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
                    <Form.Item label="Mã Giảm Giá (Code)" name="code"
                               rules={[{required: true, message: "Vui lòng nhập mã giảm giá"}]}>
                        <Input placeholder="Ví dụ: SUMMER20"/>
                    </Form.Item>
                    <Form.Item label="Giá Trị (Value)" name="value"
                               rules={[{required: true, message: "Vui lòng nhập giá trị"}]}>
                        <InputNumber min={0} style={{width: '100%'}} placeholder="Ví dụ: 20000 hoặc 0.1 (10%)"/>
                    </Form.Item>
                    <Form.Item label="Loại Giảm Giá" name="discountType"
                               rules={[{required: true, message: "Vui lòng chọn loại giảm giá"}]}>
                        <Input placeholder="Ví dụ: PERCENTAGE, FIXED_AMOUNT"/>
                    </Form.Item>
                    <Form.Item label="Ngày Bắt Đầu" name="startDate"
                               rules={[{required: true, message: "Vui lòng chọn ngày bắt đầu"}]}>
                        <DatePicker showTime style={{width: '100%'}}/>
                    </Form.Item>
                    <Form.Item label="Ngày Kết Thúc" name="endDate"
                               rules={[{required: true, message: "Vui lòng chọn ngày kết thúc"}]}>
                        <DatePicker showTime style={{width: '100%'}}/>
                    </Form.Item>
                    <Form.Item label="Số Lần Dùng Tối Đa" name="maximumUses" initialValue={100}
                               valuePropName="maximumUses">
                        <InputNumber min={1} style={{width: '100%'}}/>
                    </Form.Item>
                    <Form.Item label="Số Tiền Đơn Hàng Tối Thiểu" name="minimumOrderAmount" initialValue={0}
                               valuePropName="minimumOrderAmount">
                        <InputNumber min={0} style={{width: '100%'}}/>
                    </Form.Item>
                    <Form.Item label="Mô tả" name="description">
                        <TextArea rows={2}/>
                    </Form.Item>
                    <Form.Item label="Hoạt động" name="isActive" valuePropName="checked" initialValue={true}>
                        <Switch/>
                    </Form.Item>
                </Form>
            </Modal>

            {/* Modal Cập nhật */}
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
                        <Input disabled/>
                    </Form.Item>
                    <Form.Item label="Mã Giảm Giá (Code)" name="code"
                               rules={[{required: true, message: "Vui lòng nhập mã giảm giá"}]}>
                        <Input placeholder="Ví dụ: SUMMER20"/>
                    </Form.Item>
                    <Form.Item label="Giá Trị (Value)" name="value"
                               rules={[{required: true, message: "Vui lòng nhập giá trị"}]}>
                        <InputNumber min={0} style={{width: '100%'}} placeholder="Ví dụ: 20000 hoặc 0.1 (10%)"/>
                    </Form.Item>
                    <Form.Item label="Loại Giảm Giá" name="discountType"
                               rules={[{required: true, message: "Vui lòng chọn loại giảm giá"}]}>
                        <Input placeholder="Ví dụ: PERCENTAGE, FIXED_AMOUNT"/>
                    </Form.Item>
                    <Form.Item label="Ngày Bắt Đầu" name="startDate"
                               rules={[{required: true, message: "Vui lòng chọn ngày bắt đầu"}]}>
                        <DatePicker showTime style={{width: '100%'}}/>
                    </Form.Item>
                    <Form.Item label="Ngày Kết Thúc" name="endDate"
                               rules={[{required: true, message: "Vui lòng chọn ngày kết thúc"}]}>
                        <DatePicker showTime style={{width: '100%'}}/>
                    </Form.Item>
                    <Form.Item label="Số Lần Dùng Tối Đa" name="maximumUses">
                        <InputNumber min={1} style={{width: '100%'}}/>
                    </Form.Item>
                    <Form.Item label="Số Tiền Đơn Hàng Tối Thiểu" name="minimumOrderAmount">
                        <InputNumber min={0} style={{width: '100%'}}/>
                    </Form.Item>
                    <Form.Item label="Mô tả" name="description">
                        <TextArea rows={2}/>
                    </Form.Item>
                    <Form.Item label="Hoạt động" name="isActive" valuePropName="checked">
                        <Switch/>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default DiscountPage;