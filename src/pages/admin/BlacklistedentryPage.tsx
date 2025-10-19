import React, { useEffect, useState } from "react";
import { Modal, Space, Table, Typography, Descriptions } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useBlacklistedentry } from "../../hooks/useBlacklistedentry.ts";
import type { IBlacklistedentryResponse } from "../../types/blacklistedentry.type.ts";
import Button from "../../components/common/Button.tsx";
import dayjs from "dayjs";

const { Title } = Typography;
const { Item } = Descriptions;

// Hàm định dạng ngày tháng hiển thị thân thiện (Dùng lại từ DiscountPage)
const displayDateTime = (dateString: string | undefined | null): string => {
    if (!dateString) return "N/A";
    return dayjs(dateString).format('HH:mm:ss DD/MM/YYYY');
};

const BlacklistedentryPage: React.FC = () => {
    // 1. Khởi tạo Hooks và State
    const {
        listBlacklistedentry,
        getListBlacklistedentry,
        // Dùng deleteCategory từ hook để xóa Blacklisted entry
        deleteCategory: deleteBlacklistedEntry
    } = useBlacklistedentry();

    // State cho Modal Chi tiết
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [detailEntry, setDetailEntry] = useState<IBlacklistedentryResponse | null>(null);


    // 2. Tải dữ liệu khi component được mount
    useEffect(() => {
        getListBlacklistedentry().then();
    }, [getListBlacklistedentry]);

    // --- Logic Xử lý Detail ---
    const handleViewDetail = (record: IBlacklistedentryResponse) => {
        setDetailEntry(record);
        setIsDetailModalOpen(true);
    };

    // --- Logic Xử lý Delete ---
    const handleDelete = async (id: number) => {
        await deleteBlacklistedEntry(id); // Gọi hàm xóa từ hook
        await getListBlacklistedentry(); // Tải lại danh sách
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
            width: 150,
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        type="default"
                        onClick={() => handleViewDetail(record)}
                    >
                        Chi tiết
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
                <Title level={3} className="text-primary">Quản lý Danh sách Đen</Title>
                {/* Không có nút Thêm mới */}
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
        </div>
    );
};

export default BlacklistedentryPage;