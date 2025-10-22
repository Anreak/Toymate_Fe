import React, { useEffect, useState } from "react";
import { Table, Typography, Space, Modal, Descriptions } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useOrder } from "../../hooks/useOrder.ts";
import type { IOrderResponse } from "../../types/order.type.ts";
import Button from "../../components/common/Button.tsx";
import dayjs from "dayjs";

const { Title } = Typography;
const { Item } = Descriptions;

// --- Hàm tiện ích: Định dạng tiền tệ ---
const formatCurrency = (amount: number | null | undefined): string => {
    if (amount === undefined || amount === null) {
        return 'N/A';
    }
    // Định dạng tiền tệ Việt Nam (Ví dụ)
    return amount.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
};

// --- Hàm tiện ích: Định dạng ngày tháng ---
const displayDateTime = (dateString: string | undefined | null): string => {
    if (!dateString) return "N/A";
    return dayjs(dateString).format('HH:mm:ss DD/MM/YYYY');
};


const OrderPage: React.FC = () => {
    const { listOrder, getListOrder } = useOrder();

    // State cho Modal Chi tiết
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [detailOrder, setDetailOrder] = useState<IOrderResponse | null>(null);

    // Tải dữ liệu khi component được mount
    useEffect(() => {
        getListOrder().then();
    }, [getListOrder]);

    // --- Logic Xử lý Detail ---
    const handleViewDetail = (record: IOrderResponse) => {
        setDetailOrder(record);
        setIsDetailModalOpen(true);
    };

    // --- Định nghĩa Cột Bảng ---
    const columns: ColumnsType<IOrderResponse> = [
        { title: "ID Đơn hàng", dataIndex: "id", key: "id", width: 100 },
        { title: "Trạng thái", dataIndex: "status", key: "status", width: 150 },
        {
            title: "Tổng tiền cuối",
            dataIndex: "finalAmount",
            key: "finalAmount",
            width: 150,
            align: 'right',
            render: (amount: number) => formatCurrency(amount)
        },
        {
            title: "Ngày đặt hàng",
            dataIndex: "orderDate",
            key: "orderDate",
            width: 200,
            render: (date: string) => displayDateTime(date)
        },
        {
            title: "Hành động",
            key: "action",
            width: 150,
            render: (_, record) => (
                <Button type="primary" onClick={() => handleViewDetail(record)}>
                    Chi tiết
                </Button>
            ),
        },
    ];

    // --- JSX Render ---
    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <Space className="flex justify-between mb-4">
                <Title level={3} className="text-primary">Quản lý Đơn hàng</Title>
            </Space>

            <Table
                bordered
                rowKey="id"
                columns={columns}
                dataSource={listOrder}
                pagination={{ pageSize: 10 }}
                scroll={{ x: 'max-content' }}
            />

            {/* Modal Xem chi tiết */}
            <Modal
                title="Chi tiết Đơn hàng"
                open={isDetailModalOpen}
                onCancel={() => { setIsDetailModalOpen(false); setDetailOrder(null); }}
                footer={[
                    <Button key="close" onClick={() => setIsDetailModalOpen(false)}>
                        Đóng
                    </Button>
                ]}
                width={800}
            >
                {detailOrder && (
                    <Descriptions bordered column={2} size="middle" className="mt-4">
                        {/* Hàng 1: ID & Ngày */}
                        <Item label="ID Đơn hàng">{detailOrder.id}</Item>
                        <Item label="Ngày đặt">{displayDateTime(detailOrder.orderDate)}</Item>

                        {/* Hàng 2: Trạng thái & User */}
                        <Item label="Trạng thái" span={1}>
                            <span className="font-medium text-blue-600">{detailOrder.status}</span>
                        </Item>
                        <Item label="ID Người dùng">{detailOrder.userId}</Item>

                        {/* Hàng 3: Địa chỉ & Phụ phí */}
                        <Item label="ID Địa chỉ Ship">{detailOrder.shippingAddressId}</Item>
                        <Item label="Phí Ship">{formatCurrency(detailOrder.totalShippingFee)}</Item>

                        {/* Hàng 4: Giá trị */}
                        <Item label="Tổng phụ (Subtotal)">{formatCurrency(detailOrder.subtotalAmount)}</Item>
                        <Item label="Tổng tiền cuối">{formatCurrency(detailOrder.finalAmount)}</Item>

                        {/* Hàng 5: Giảm giá */}
                        <Item label="Mã giảm giá áp dụng">{detailOrder.discountCodeApplied || 'Không'}</Item>
                        <Item label="Số tiền giảm">{formatCurrency(detailOrder.discountAmountApplied)}</Item>

                        {/* Hàng 6: Lý do hủy (Nếu có) */}
                        <Item label="Lý do hủy" span={2}>
                            <span className="text-red-500">{detailOrder.reasonForCancelation || 'N/A'}</span>
                        </Item>
                    </Descriptions>
                )}
            </Modal>
        </div>
    );
};

export default OrderPage;