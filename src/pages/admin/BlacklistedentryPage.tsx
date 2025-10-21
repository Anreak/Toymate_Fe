import React, { useEffect, useState } from "react";
import { Form, Input, Select, Modal, Space, Table, Typography, Descriptions, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useBlacklistedentry } from "../../hooks/useBlacklistedentry.ts";
import type { IBlacklistedentryResponse, IAddEntryRequest } from "../../types/blacklistedentry.type.ts";
import Button from "../../components/common/Button.tsx";
import dayjs from "dayjs";

const { Title } = Typography;
const { Item } = Descriptions;
const { TextArea } = Input;
const { Option } = Select;

// --- Định nghĩa Kiểu dữ liệu cho Form Tạo mới ---
interface IBlacklistedEntryFormValues {
    // Thêm "" cho placeholder
    entryType: "IPAddress" | "Email" | "PhoneNumber" | "AddressLine" | "";
    value: string;
    reason: string;
}

// --- Constants cho EntryType ---
const EntryTypes = [
    "IPAddress",
    "Email",
    "PhoneNumber",
    "AddressLine"
];


// Hàm định dạng ngày tháng hiển thị thân thiện
const displayDateTime = (dateString: string | undefined | null): string => {
    if (!dateString) return "N/A";
    return dayjs(dateString).format('HH:mm:ss DD/MM/YYYY');
};

const BlacklistedentryPage: React.FC = () => {
    // 1. Khởi tạo Hooks và State
    const {
        listBlacklistedentry,
        getListBlacklistedentry,
        deleteEntry: deleteBlacklistedEntry,
        addNewEntry
    } = useBlacklistedentry();

    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [detailEntry, setDetailEntry] = useState<IBlacklistedentryResponse | null>(null);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [createForm] = Form.useForm<IBlacklistedEntryFormValues>();


    // 2. Tải dữ liệu khi component được mount
    useEffect(() => {
        getListBlacklistedentry().then();
    }, [getListBlacklistedentry]);

    // --- Logic Xử lý Detail ---
    // const handleViewDetail = (record: IBlacklistedentryResponse) => {
    //     setDetailEntry(record);
    //     setIsDetailModalOpen(true);
    // };

    // --- Logic Xử lý Tạo mới ---
    const handleCreate = async (values: IBlacklistedEntryFormValues) => {
        const payload: IAddEntryRequest = {
            entryType: values.entryType,
            value: values.value,
            reason: values.reason,
        };

        await addNewEntry(payload);
        setIsCreateModalOpen(false);
        message.success("Thêm entry thành công!")
        createForm.resetFields();
        await getListBlacklistedentry();
    };


    // --- Logic Xử lý Delete ---
    const handleDelete = async (id: number) => {
        await deleteBlacklistedEntry(id);
        await getListBlacklistedentry();
    };

    // --- Định nghĩa Cột Bảng ---
    const columns: ColumnsType<IBlacklistedentryResponse> = [
        { title: "ID", dataIndex: "id", key: "id", width: 80 },
        { title: "Loại Entry", dataIndex: "entryType", key: "entryType", width: 150 },
        { title: "Giá trị (Value)", dataIndex: "value", key: "value" },
        { title: "Lý do", dataIndex: "reason", key: "reason" },
        {
            title: "Ngày thêm", dataIndex: "addedAt", key: "addedAt", width: 180,
            render: (addedAt: string) => displayDateTime(addedAt)
        },
        {
            title: "Hành động",
            key: "action",
            width: 220,
            render: (_, record) => (
                <Space size="middle">
                    {/* <Button
                        type="default"
                        onClick={() => handleViewDetail(record)}
                    >
                        Chi tiết
                    </Button> */}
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
            <Space className="flex justify-between mb-4" style={{ width: '100%' }}>
                <Title level={3} className="text-primary">Quản lý Danh sách Đen</Title>
                <Button type="primary" onClick={() => setIsCreateModalOpen(true)}>
                    + Thêm Entry
                </Button>
            </Space>

            <Table
                bordered
                rowKey="id"
                columns={columns}
                dataSource={listBlacklistedentry}
                pagination={{ pageSize: 10 }}
            />

            {/* Modal Xem chi tiết */}
            <Modal
                title="Chi tiết Entry trong Danh sách Đen"
                open={isDetailModalOpen}
                onCancel={() => {
                    setIsDetailModalOpen(false);
                    setDetailEntry(null);
                }}
                footer={[
                    <Button key="close" onClick={() => setIsDetailModalOpen(false)}>
                        Đóng
                    </Button>
                ]}
                width={700}
            >
                {detailEntry && (
                    <Descriptions bordered column={1} size="middle" className="mt-4">
                        <Item label="ID">{detailEntry.id}</Item>
                        <Item label="Loại Entry">{detailEntry.entryType}</Item>
                        <Item label="Giá trị">{detailEntry.value}</Item>
                        <Item label="Ngày thêm">{displayDateTime(detailEntry.addedAt)}</Item>
                        <Item label="Lý do" span={2}>{detailEntry.reason}</Item>
                    </Descriptions>
                )}
            </Modal>

            {/* Modal Thêm mới */}
            <Modal
                title="Thêm Entry mới vào Danh sách Đen"
                open={isCreateModalOpen}
                onCancel={() => { setIsCreateModalOpen(false); createForm.resetFields(); }}
                okText="Thêm"
                cancelText="Hủy"
                onOk={() => createForm.submit()}
                destroyOnClose
            >
                <Form form={createForm} layout="vertical" onFinish={handleCreate}>
                    <Form.Item
                        label="Loại Entry"
                        name="entryType"
                        rules={[{ required: true, message: "Vui lòng chọn loại entry" }]}
                    >
                        <Select placeholder="Chọn loại entry">
                            {/* Option mặc định/placeholder */}
                            <Option value="" disabled>Chọn loại entry</Option>

                            {/* Map qua mảng EntryTypes cố định */}
                            {EntryTypes.map(type => (
                                <Option key={type} value={type}>{type}</Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item label="Giá trị (Value)" name="value" rules={[{ required: true, message: "Vui lòng nhập giá trị" }]}>
                        <Input placeholder="Ví dụ: user@bad.com hoặc 192.168.1.1" />
                    </Form.Item>

                    <Form.Item label="Lý do" name="reason" rules={[{ required: true, message: "Vui lòng nhập lý do" }]}>
                        <TextArea rows={3} placeholder="Lý do chi tiết thêm vào danh sách đen" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default BlacklistedentryPage;