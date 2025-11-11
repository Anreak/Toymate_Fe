import React from 'react';
import {Avatar, Button, Divider, Modal, Steps} from 'antd';
import type {ISellerOrder} from "../../../types/order.type.ts";
import {formatVND} from "../../../utils/helpers.ts";
import dayjs from 'dayjs';

const {Step} = Steps;

interface OrderDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    order: ISellerOrder | null;
}

// ---- Helpers ----
const fmt = (d?: string | Date | null) =>
    d ? dayjs(d).format('DD/MM/YYYY') : '';

/** Map status -> index step */
const getCurrentStep = (status: ISellerOrder['sellerOrderStatus']) => {
    switch (status) {
        case 'Pending':
            return 0;
        case 'Processing':
            return 1;
        case 'Shipped':
            return 2;
        case 'Completed':
            return 3;
        case 'Unpaid':
            return 0; // vẫn ở bước đầu
        case 'Cancelled':
            return 0; // hủy: coi như dừng từ đầu
        case 'Refunded':
            return 3; // đã hoàn tiền sau khi hoàn tất
        default:
            return 0;
    }
};

const OrderDetailModal: React.FC<OrderDetailModalProps> = ({isOpen, onClose, order}) => {
    if (!order) return null;

    const currentStep = getCurrentStep(order.sellerOrderStatus);
    const isCancelled = order.sellerOrderStatus === 'Cancelled';
    const isRefunded = order.sellerOrderStatus === 'Refunded';
    const isUnpaid = order.sellerOrderStatus === 'Unpaid';

    // cố gắng lấy mốc thời gian hợp lý nếu BE chưa đồng bộ tên field
    const createdAt = fmt(order.createdAt);
    const processedAt = fmt((order as any).processedAt || (order as any).confirmedAt);
    const shippedAt = fmt((order as any).shippedAt || (order as any).delveringDate || (order as any).pickingDate);
    const completedAt = fmt((order as any).completedAt || (order as any).deliveredAt);

    return (
        <Modal
            title={`Chi Tiết Đơn Hàng #${order.id}`}
            open={isOpen}
            onCancel={onClose}
            footer={<Button onClick={onClose}>Đóng</Button>}
            width={800}
        >
            <div className="space-y-6">
                {/* Trạng thái */}
                <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-4">Trạng thái đơn hàng</h3>
                    <Steps
                        current={currentStep}
                        status={isCancelled ? 'error' : isRefunded ? 'finish' : isUnpaid ? 'wait' : 'process'}
                    >
                        <Step title={isUnpaid ? 'Chưa thanh toán' : 'Chờ xác nhận'} description={createdAt}/>
                        <Step title="Đang giao" description={processedAt}/>
                        <Step title="Đã giao" description={shippedAt}/>
                        <Step title={isRefunded ? 'Đã hoàn tiền' : 'Hoàn thành'} description={completedAt}/>
                    </Steps>

                    {isCancelled && (
                        <p className="text-red-500 mt-2 text-center">Đơn hàng đã bị hủy.</p>
                    )}
                    {isRefunded && (
                        <p className="text-purple-600 mt-2 text-center">Đơn hàng đã được hoàn tiền.</p>
                    )}
                    {isUnpaid && (
                        <p className="text-orange-500 mt-2 text-center">Đơn hàng chưa được thanh toán.</p>
                    )}
                </div>

                {/* Vận chuyển */}
                <div>
                    <h3 className="font-semibold mb-2">Thông tin vận chuyển</h3>
                    {order.trackingCode ? (
                        <p>
                            Mã vận đơn:{' '}
                            <span className="font-medium text-blue-600">{order.trackingCode}</span>
                        </p>
                    ) : (
                        <p className="text-gray-500">Chưa có mã vận đơn.</p>
                    )}
                    <p>Ngày xử lý: <span className="font-medium">{processedAt ||
                        <span className="text-gray-500">Chưa xử lý</span>}</span></p>
                    <p>Ngày lấy hàng: <span className="font-medium">{fmt((order as any).pickingDate) ||
                        <span className="text-gray-500">—</span>}</span></p>
                    <p>Ngày gửi/giao: <span
                        className="font-medium">{fmt((order as any).delveringDate || (order as any).shippedAt) ||
                        <span className="text-gray-500">—</span>}</span></p>
                </div>

                <Divider/>

                {/* Sản phẩm */}
                <div>
                    <h3 className="font-semibold mb-4">Các sản phẩm trong đơn</h3>
                    <div className="space-y-4">
                        {order?.orderItems?.map(item => (
                            <div key={item.id} className="flex items-center gap-4">
                                <Avatar shape="square" size={64} src={item.imageUrl}>
                                    {item.productName.charAt(0)}
                                </Avatar>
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

                <Divider/>

                {/* Tổng kết */}
                <div className="space-y-2 text-left">
                    <p>
                        Tạm tính:{' '}
                        <span className="w-32 inline-block text-left">
              {formatVND(order.totalSellerAmount - order.shippingFee)}
            </span>
                    </p>
                    <p>
                        Phí vận chuyển:{' '}
                        <span className="w-32 inline-block text-left">
              {formatVND(order.shippingFee)}
            </span>
                    </p>
                    <p className="text-lg font-bold">
                        Tổng cộng:{' '}
                        <span className="w-32 inline-block text-left text-red-500">
              {formatVND(order.totalSellerAmount)}
            </span>
                    </p>
                </div>
            </div>
        </Modal>
    );
};

export default OrderDetailModal;
