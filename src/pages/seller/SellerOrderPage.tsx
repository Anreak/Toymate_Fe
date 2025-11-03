import React, { useEffect, useState } from 'react';
import { Button, Card, Descriptions, List, message, Modal, Space, Spin, Table, Tag } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, EyeOutlined } from '@ant-design/icons';
import { useSeller } from '../../hooks/useSeller';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import type { IOrderItem, ISellerOrder } from '../../types/order.type';

const SellerOrderPage: React.FC = () => {
    const {
        sellerOrders,
        sellerOrderDetail,
        loading,
        getSellerOrders,
        getDetailSellerOrder,
        confirmSellerOrder,
        denySellerOrder
    } = useSeller();

    const [detailModalOpen, setDetailModalOpen] = useState(false);
    const [detailLoading, setDetailLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    useEffect(() => {
        getSellerOrders().then();
    }, [getSellerOrders]);

    // View order detail
    const handleViewDetail = async (record: ISellerOrder) => {
        setDetailModalOpen(true);
        setDetailLoading(true);
        try {
            await getDetailSellerOrder(record.id);
        } catch {
            message.error('Không thể tải chi tiết đơn hàng');
        } finally {
            setDetailLoading(false);
        }
    };

    // Confirm order
    const handleConfirmOrder = async (orderId: number) => {
        Modal.confirm({
            title: 'Xác nhận đơn hàng',
            content: 'Bạn chắc chắn muốn xác nhận đơn hàng này?',
            okText: 'Xác nhận',
            cancelText: 'Hủy',
            onOk: async () => {
                await confirmSellerOrder(orderId);
            },
        });
    };

    // Deny order
    const handleDenyOrder = async (orderId: number) => {
        Modal.confirm({
            title: 'Hủy đơn hàng',
            content: 'Bạn chắc chắn muốn hủy đơn hàng này?',
            okText: 'Xác nhận',
            cancelText: 'Không',
            okButtonProps: { danger: true },
            onOk: async () => {
                await denySellerOrder(orderId);
            },
        });
    };

    // Get status color
    const getStatusColor = (status: string) => {
        const statusColors: Record<string, string> = {
            Pending: 'gold',
            Confirmed: 'blue',
            Delivering: 'cyan',
            Completed: 'green',
            Cancelled: 'red',
        };
        return statusColors[status] || 'default';
    };

    // Get status text in Vietnamese
    const getStatusText = (status: string) => {
        const statusTexts: Record<string, string> = {
            Pending: 'Chờ xử lý',
            Confirmed: 'Đã xác nhận',
            Delivering: 'Đang giao',
            Completed: 'Hoàn thành',
            Cancelled: 'Đã hủy',
        };
        return statusTexts[status] || status;
    };

    // Format date if parseable; otherwise show the original string (e.g., "Sáng 2025-11-04")
    const displayDate = (value?: string | null): React.ReactNode => {
        if (!value) return <span className="text-gray-400">Chưa có</span>;
        const date = new Date(value);
        if (isNaN(date.getTime())) {
            return value;
        }
        return date.toLocaleString('vi-VN');
    };

    // Table columns
    const columns: ColumnsType<ISellerOrder> = [

        {
            title: 'Mã theo dõi',
            dataIndex: 'trackingCode',
            key: 'trackingCode',
            width: 150,
            render: (code) => code || <span className="text-gray-400">Chưa có</span>,
        },
        {
            title: 'Ngày tạo',
            dataIndex: 'createdAt',
            key: 'createdAt',
            width: 160,
            render: (date) => new Date(date).toLocaleString('vi-VN'),
        },
        {
            title: 'Phí vận chuyển',
            dataIndex: 'shippingFee',
            key: 'shippingFee',
            width: 130,
            align: 'right',
            render: (fee) => <span className="text-orange-600 font-semibold">{fee.toLocaleString()} đ</span>,
        },
        {
            title: 'Tổng tiền',
            dataIndex: 'totalSellerAmount',
            key: 'totalSellerAmount',
            width: 150,
            align: 'right',
            render: (total) => <span className="text-green-600 font-bold text-base">{total.toLocaleString()} đ</span>,
        },
        {
            title: 'Trạng thái',
            dataIndex: 'sellerOrderStatus',
            key: 'sellerOrderStatus',
            width: 130,
            align: 'center',
            render: (status) => (
                <Tag color={getStatusColor(status)} className="px-3 py-1">
                    {getStatusText(status)}
                </Tag>
            ),
        },
        {
            title: 'Thao tác',
            key: 'action',
            width: 200,
            align: 'center',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="default"
                        size="small"
                        icon={<EyeOutlined />}
                        onClick={() => handleViewDetail(record)}
                    >
                        Chi tiết
                    </Button>
                    {record.sellerOrderStatus === 'Pending' && (
                        <>
                            <Button
                                type="primary"
                                size="small"
                                icon={<CheckCircleOutlined />}
                                onClick={() => handleConfirmOrder(record.id)}
                            >
                                Xác nhận
                            </Button>
                            <Button
                                danger
                                size="small"
                                icon={<CloseCircleOutlined />}
                                onClick={() => handleDenyOrder(record.id)}
                            >
                                Hủy
                            </Button>
                        </>
                    )}
                </Space>
            ),
        },
    ];

    // Handle table pagination
    const handleTableChange = (pagination: TablePaginationConfig) => {
        setCurrentPage(pagination.current || 1);
        setPageSize(pagination.pageSize || 10);
    };

    return (
        <div className="p-6">
            <Card
                title={<span className="text-xl font-bold">📦 Quản Lý Đơn Hàng</span>}
                extra={
                    <Button type="primary" onClick={() => getSellerOrders()}>
                        🔄 Làm mới
                    </Button>
                }
            >
                <Table
                    columns={columns}
                    dataSource={sellerOrders?.data?.map((order) => ({
                        ...order,
                        key: order.id,
                    })) || []}
                    pagination={{
                        current: currentPage,
                        pageSize: pageSize,
                        total: sellerOrders?.data?.length || 0,
                        showSizeChanger: true,
                        pageSizeOptions: ['10', '20', '50'],
                        showTotal: (total) => `Tổng cộng ${total} đơn hàng`,
                    }}
                    onChange={handleTableChange}
                    loading={loading}
                    scroll={{ x: 1200 }}
                />
            </Card>

            {/* Order Detail Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <EyeOutlined className="text-blue-500" />
                        <span>Chi Tiết Đơn Hàng {sellerOrderDetail?.data?.id ? `#${sellerOrderDetail.data.id}` : ''}</span>
                    </div>
                }
                open={detailModalOpen}
                onCancel={() => setDetailModalOpen(false)}
                width={900}
                footer={[
                    <Button key="close" onClick={() => setDetailModalOpen(false)}>
                        Đóng
                    </Button>,
                ]}
            >
                <Spin spinning={detailLoading}>
                    {sellerOrderDetail?.data && (
                        <div className="space-y-4">
                            {/* Order Information */}
                            <Descriptions bordered column={2} size="small">
                                <Descriptions.Item label="ID Đơn hàng">{sellerOrderDetail.data.id}</Descriptions.Item>
                                <Descriptions.Item
                                    label="ID Người bán">{sellerOrderDetail.data.sellerId}</Descriptions.Item>
                                <Descriptions.Item label="Mã theo dõi">
                                    {sellerOrderDetail.data.trackingCode ||
                                        <span className="text-gray-400">Chưa có</span>}
                                </Descriptions.Item>
                                <Descriptions.Item label="Trạng thái">
                                    <Tag color={getStatusColor(sellerOrderDetail.data.sellerOrderStatus)}>
                                        {getStatusText(sellerOrderDetail.data.sellerOrderStatus)}
                                    </Tag>
                                </Descriptions.Item>
                                <Descriptions.Item label="Ngày tạo">
                                    {new Date(sellerOrderDetail.data.createdAt).toLocaleString('vi-VN')}
                                </Descriptions.Item>
                                <Descriptions.Item label="Ngày xác nhận">
                                    {sellerOrderDetail.data.confirmedAt
                                        ? displayDate(sellerOrderDetail.data.confirmedAt)
                                        : <span className="text-gray-400">Chưa xác nhận</span>
                                    }
                                </Descriptions.Item>
                                <Descriptions.Item label="Ngày lấy hàng">
                                    {sellerOrderDetail.data.pickingDate
                                        ? sellerOrderDetail.data.pickingDate
                                        : <span className="text-gray-400">Không có sẵn</span>}
                                </Descriptions.Item>
                                <Descriptions.Item label="Ngày giao hàng">
                                    {sellerOrderDetail.data.delveringDate
                                        ? (sellerOrderDetail.data.delveringDate)
                                        : <span className="text-gray-400">Không có sẵn</span>}
                                </Descriptions.Item>
                                <Descriptions.Item label="Phí vận chuyển">
                                    <span className="text-orange-600 font-semibold">
                                        {sellerOrderDetail.data.shippingFee.toLocaleString()} đ
                                    </span>
                                </Descriptions.Item>
                                <Descriptions.Item label="Tổng tiền" span={2}>
                                    <span className="text-green-600 font-bold text-lg">
                                        {sellerOrderDetail.data.totalSellerAmount.toLocaleString()} đ
                                    </span>
                                </Descriptions.Item>
                            </Descriptions>

                            {/* Order Items */}
                            <div className="mt-6">
                                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                    📋 Sản phẩm trong đơn hàng
                                </h3>
                                {sellerOrderDetail.data.orderItems && sellerOrderDetail.data.orderItems.length > 0 ? (
                                    <List
                                        bordered
                                        dataSource={sellerOrderDetail.data.orderItems}
                                        renderItem={(item: IOrderItem) => (
                                            <List.Item key={item.id}>
                                                <div className="flex justify-between items-center w-full">
                                                    <div className="flex-1">
                                                        <div
                                                            className="font-semibold text-base">{item.productName}</div>
                                                        <div className="text-gray-500 text-sm mt-1">
                                                            Số lượng: <span
                                                                className="font-semibold text-blue-600">{item.quantity}</span>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-gray-600">
                                                            Đơn giá: <span
                                                                className="font-semibold">{item.price.toLocaleString()} đ</span>
                                                        </div>
                                                        <div className="text-green-600 font-bold text-lg mt-1">
                                                            {item.totalPrice.toLocaleString()} đ
                                                        </div>
                                                    </div>
                                                </div>
                                            </List.Item>
                                        )}
                                    />
                                ) : (
                                    <div className="text-center text-gray-500 py-8 border rounded">
                                        Không có thông tin sản phẩm
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </Spin>
            </Modal>
        </div>
    );
};

export default SellerOrderPage;

