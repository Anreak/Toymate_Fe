import React, {useEffect, useState} from 'react';
import {Avatar, Button, Card, Divider, Empty, Pagination, Popconfirm, Spin, Tag} from 'antd';
import {useOrder} from "../../hooks/useOrder.ts";
import type {ISellerOrder} from "../../types/order.type.ts";
import {formatVND} from "../../utils/helpers.ts";
import dayjs from 'dayjs';
import RefundRequestModal from "../../components/buyer/order/RefundRequestModal.tsx";
import ReviewModal from "../../components/buyer/order/ReviewModal.tsx";
import OrderDetailModal from "../../components/buyer/order/OrderDetailModal.tsx";

const StatusTag: React.FC<{ status: ISellerOrder['sellerOrderStatus'] }> = ({status}) => {
    const statusMap: Record<string, { color: string; text: string }> = {
        Pending: {color: 'gold', text: 'Chờ xác nhận'},
        Processing: {color: 'blue', text: 'Đang giao'},
        Shipped: {color: 'cyan', text: 'Đã giao'},
        Unpaid: {color: 'orange', text: 'Chưa thanh toán'},
        Completed: {color: 'green', text: 'Đã hoàn thành'},
        Cancelled: {color: 'default', text: 'Đã hủy'},
        Refunded: {color: 'purple', text: 'Đã hoàn tiền'},
    };

    const {color, text} = statusMap[status] ?? {color: 'default', text: status};
    return <Tag color={color}>{text}</Tag>;
};

const OrderHistoryPage: React.FC = () => {
    const {sellerOrders, isLoading, getOrderHistory, userUpdateOrderStatus} = useOrder();
    const [currentPage, setCurrentPage] = useState(1);
    const [isRefundModalOpen, setIsRefundModalOpen] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);
    const pageSize = 5;

    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<{ id: number; name: string } | null>(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<ISellerOrder | null>(null);

    useEffect(() => {
        getOrderHistory().then();
    }, [getOrderHistory]);

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedOrders = sellerOrders.slice(startIndex, endIndex);

    const handleOpenDetailModal = (order: ISellerOrder) => {
        setSelectedOrder(order);
        setIsDetailModalOpen(true);
    };

    const handleOpenReviewModal = (productId: number, productName: string) => {
        setSelectedProduct({id: productId, name: productName});
        setIsReviewModalOpen(true);
    };

    const handleCloseReviewModal = () => {
        setIsReviewModalOpen(false);
        setSelectedProduct(null);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleOpenRefundModal = (orderId: number) => {
        setSelectedOrderId(orderId);
        setIsRefundModalOpen(true);
    };

    return (
        <div className="w-full">
            <h1 className="text-2xl font-semibold text-blue mb-6">Đơn Hàng Của Tôi</h1>

            {isLoading && sellerOrders.length === 0 ? (
                <div className="text-center py-10">
                    <Spin size="large"/>
                </div>
            ) : sellerOrders.length > 0 ? (
                <>
                    <div className="space-y-6">
                        {paginatedOrders.map(order => (
                            <Card key={order.id} bordered className="shadow-sm hover:shadow-md transition-shadow">
                                <div
                                    className="flex flex-col md:flex-row justify-between items-start border-b pb-3 mb-4">
                                    <div>
                                        <p className="font-semibold text-lg">Mã đơn hàng: #{order.id}</p>
                                        <p className="text-sm text-gray-500">
                                            Ngày đặt: {dayjs(order.createdAt).format('HH:mm DD/MM/YYYY')}
                                        </p>
                                    </div>
                                    <div className="mt-2 md:mt-0 text-left md:text-right">
                                        <StatusTag status={order.sellerOrderStatus}/>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {order?.orderItems && order?.orderItems.map(item => (
                                        <div key={item.id} className="flex items-center gap-4">
                                            <Avatar shape="square" size={64} src={item.imageUrl}>
                                                {item.productName.charAt(0)}
                                            </Avatar>
                                            <div className="flex-1">
                                                <p className="font-medium line-clamp-1">{item.productName}</p>
                                                <p className="text-sm text-gray-500">Số lượng: {item.quantity}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-medium">{formatVND(item.price)}</p>
                                                {order.sellerOrderStatus === 'Completed' && (
                                                    <Button
                                                        size="small"
                                                        onClick={() => handleOpenReviewModal(item.id, item.productName)}
                                                    >
                                                        Viết đánh giá
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <Divider className="my-4"/>

                                <div className="flex flex-col md:flex-row justify-between items-end">
                                    <div className="w-full md:w-auto text-left mb-4 md:mb-0">
                                        {order.trackingCode && (
                                            <p className="text-sm">
                                                Mã vận đơn: <span
                                                className="font-semibold text-blue-600">{order.trackingCode}</span>
                                            </p>
                                        )}
                                    </div>
                                    <div className="w-full md:w-auto text-left md:text-right space-y-2">
                                        <p className="text-gray-600">
                                            Phí vận chuyển: <span
                                            className="font-medium">{formatVND(order.shippingFee)}</span>
                                        </p>
                                        <p className="text-lg font-semibold">
                                            Tổng cộng: <span
                                            className="text-red-500">{formatVND(order.totalSellerAmount)}</span>
                                        </p>
                                        <div className="flex justify-end gap-2 mt-2">
                                            {order.sellerOrderStatus === 'Pending' && (
                                                <Popconfirm
                                                    title="Hủy đơn hàng?"
                                                    description="Bạn chắc chắn muốn hủy đơn hàng này khi đang chờ xác nhận?"
                                                    okText="Hủy đơn"
                                                    okType="danger"
                                                    cancelText="Không"
                                                    onConfirm={async () => {
                                                        await userUpdateOrderStatus(order.id, 'Cancelled')

                                                        await getOrderHistory()
                                                    }
                                                    }
                                                >
                                                    <Button danger>Hủy đơn</Button>
                                                </Popconfirm>
                                            )}
                                            {(order.sellerOrderStatus === 'Shipped') && (
                                                <Button onClick={() => handleOpenRefundModal(order.id)}>
                                                    Yêu cầu Hoàn tiền
                                                </Button>
                                            )}
                                            <Button type="primary" onClick={() => handleOpenDetailModal(order)}>
                                                Xem chi tiết
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div className="mt-6 flex justify-center">
                        <Pagination
                            current={currentPage}
                            pageSize={pageSize}
                            total={sellerOrders.length}
                            onChange={handlePageChange}
                            showSizeChanger={false}
                        />
                    </div>
                </>
            ) : (
                <Empty description="Bạn chưa có đơn hàng nào."/>
            )}
            <RefundRequestModal
                isOpen={isRefundModalOpen}
                onClose={() => setIsRefundModalOpen(false)}
                orderId={selectedOrderId}
                amount={sellerOrders.find(o => o.id === selectedOrderId)?.totalSellerAmount}
            />
            <ReviewModal
                isOpen={isReviewModalOpen}
                onClose={handleCloseReviewModal}
                productId={selectedProduct?.id || null}
                productName={selectedProduct?.name || ''}
            />
            <OrderDetailModal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                order={selectedOrder}
            />
        </div>
    );
};

export default OrderHistoryPage;