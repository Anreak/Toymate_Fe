import React from 'react';
import {Button, Form, Input, Modal} from 'antd';
import {useRefund} from "../../../hooks/useRefund.ts";

interface RefundRequestModalProps {
    isOpen: boolean;
    status: string
    onClose: () => void;
    orderId: number | null;
}

const RefundRequestModal: React.FC<RefundRequestModalProps> = ({isOpen, status, onClose, orderId}) => {
    const [form] = Form.useForm();
    const {isLoading, createRefundRequest} = useRefund();

    const handleFinish = async (values: { reason: string }) => {
        if (!orderId) return;

        const success = await createRefundRequest({
            orderId: orderId,
            reason: values.reason,
            status: status,
        });

        if (success) {
            onClose();
            form.resetFields();
        }
    };

    const handleCancel = () => {
        form.resetFields();
        onClose();
    };

    return (
        <Modal
            title={`Yêu cầu hoàn tiền cho Đơn hàng #${orderId}`}
            open={isOpen}
            onCancel={handleCancel}
            footer={[
                <Button key="back" onClick={handleCancel}>
                    Hủy
                </Button>,
                <Button
                    key="submit"
                    type="primary"
                    danger
                    loading={isLoading}
                    onClick={() => form.submit()}
                >
                    Gửi Yêu Cầu
                </Button>,
            ]}
        >
            <Form form={form} layout="vertical" onFinish={handleFinish}>
                <p className="mb-4">
                    Vui lòng cung cấp lý do chi tiết để chúng tôi có thể xử lý yêu cầu của bạn một cách tốt nhất.
                </p>
                <Form.Item
                    name="reason"
                    label="Lý do yêu cầu hoàn tiền"
                    rules={[{required: true, message: 'Vui lòng mô tả lý do!'}]}
                >
                    <Input.TextArea
                        rows={5}
                        placeholder="Ví dụ: Sản phẩm bị lỗi kỹ thuật, giao sai sản phẩm..."
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default RefundRequestModal;