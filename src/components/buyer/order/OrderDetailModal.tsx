import React from 'react';
import { Avatar, Button, Divider, Modal, Steps } from 'antd';
import type { ISellerOrder } from "../../../types/order.type.ts";
import { formatVND } from "../../../utils/helpers.ts";
import dayjs from 'dayjs';

const { Step } = Steps;

interface OrderDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    order: ISellerOrder | null;
}

// Helper để xác định bước hiện tại của đơn hàng
const getCurrentStep = (status: ISellerOrder['sellerOrderStatus']) => {
    switch (status) {
        case 'Pending':
            return 0;
        case 'Confirmed':
            return 1;
        case 'Delivering':
            return 2;
        case 'Completed':
            return 3;
        case 'Cancelled':
            return 0; // Nếu hủy, quay về bước đầu
        default:
            return 0;
    }
};

const OrderDetailModal: React.FC<OrderDetailModalProps> = ({ isOpen, onClose, order }) => {
    if (!order) return null;

    const currentStep = getCurrentStep(order.sellerOrderStatus);
    const isCancelled = order.sellerOrderStatus === 'Cancelled';

    return (
        <Modal
            title={`Chi Tiết Đơn Hàng #${order.id}`}
            open={isOpen}
            onCancel={onClose}
            footer={<Button onClick={onClose}>Đóng</Button>}
            width={800}
        >
            <div className="space-y-6">
                {/* Thông tin trạng thái */}
                <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-4">Trạng thái đơn hàng</h3>
                    <Steps current={currentStep} status={isCancelled ? 'error' : 'process'}>
                        <Step title="Chờ xác nhận" description={dayjs(order.createdAt).format('DD/MM/YYYY')} />
                        <Step title="Đã xác nhận"
                            description={order.confirmedAt ? dayjs(order.confirmedAt).format('DD/MM/YYYY') : ''} />
                        <Step title="Đang giao"
                            description={order.deliveringAt ? dayjs(order.deliveringAt).format('DD/MM/YYYY') : ''} />
                        <Step title="Hoàn thành" />
                    </Steps>
                    {isCancelled && <p className="text-red-500 mt-2 text-center">Đơn hàng đã bị hủy.</p>}
                </div>

                {/* Thông tin vận chuyển */}
                <div>
                    <h3 className="font-semibold mb-2">Thông tin vận chuyển</h3>
                    {order.trackingCode ? (
                        <p>Mã vận đơn: <span className="font-medium text-blue-600">{order.trackingCode}</span></p>
                    ) : (
                        <p className="text-gray-500">Chưa có mã vận đơn.</p>
                    )}
                    <p>
                        Ngày xác nhận: <span className="font-medium">{order.confirmedAt ? order.confirmedAt : <span className="text-gray-500">Chưa xác nhận</span>}</span>
                    </p>
                    <p>
                        Ngày lấy hàng: <span className="font-medium">{order.pickingDate} </span>
                    </p>
                    <p>
                        Ngày giao hàng: <span className="font-medium">{order.delveringDate} </span>
                    </p>
                </div>

                <Divider />

                {/* Danh sách sản phẩm */}
                <div>
                    <h3 className="font-semibold mb-4">Các sản phẩm trong đơn</h3>
                    <div className="space-y-4">
                        {order?.orderItems && order?.orderItems.map(item => (
                            <div key={item.id} className="flex items-center gap-4">
                                <Avatar shape="square" size={64}
                                    src={item.imageUrl}>{item.productName.charAt(0)}</Avatar>
                                <div className="flex-1">
                                    <p className="font-medium">{item.productName}</p>
                                    <p className="text-sm text-gray-500">Số lượng: x{item.quantity}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium">{formatVND(item.price)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <Divider />

                {/* Tổng kết chi phí */}
                <div className="space-y-2 text-left">
                    <p>Tạm tính: <span
                        className="w-32 inline-block text-left">{formatVND(order.totalSellerAmount - order.shippingFee)}</span>
                    </p>
                    <p>Phí vận chuyển: <span
                        className="w-32 inline-block text-left">{formatVND(order.shippingFee)}</span></p>
                    <p className="text-lg font-bold">Tổng cộng: <span
                        className="w-32 inline-block text-left text-red-500">{formatVND(order.totalSellerAmount)}</span>
                    </p>
                </div>
            </div>
        </Modal>
    );
};

export default OrderDetailModal;