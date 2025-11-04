import React from 'react';
import { Button, Form, Input, Modal, Rate } from 'antd';
import { useReview } from "../../../hooks/useReview.ts";
import { useSelector } from 'react-redux';
import { getUserId } from "../../../store/reducers/auth.ts";


interface ReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    productId: number | null;
    productName: string | null;
}

const ReviewModal: React.FC<ReviewModalProps> = ({ isOpen, onClose, productId, productName }) => {
    const [form] = Form.useForm();
    const { createReview } = useReview();
    const userId = useSelector(getUserId);

    const handleFinish = async (values: { rating: number; comment: string }) => {
        if (!productId || !userId) return;

        const success = await createReview({
            productId: productId,
            userId: userId,
            rating: values.rating,
            comment: values.comment,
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
            title={`Đánh giá sản phẩm: ${productName}`}
            open={isOpen}
            onCancel={handleCancel}
            footer={[
                <Button key="back" onClick={handleCancel}>
                    Hủy
                </Button>,
                <Button key="submit" type="primary" danger onClick={() => form.submit()}>
                    Gửi đánh giá
                </Button>,
            ]}
        >
            <Form form={form} layout="vertical" onFinish={handleFinish}>
                <Form.Item
                    name="rating"
                    label="Bạn đánh giá sản phẩm này bao nhiêu sao?"
                    rules={[{ required: true, message: 'Vui lòng chọn số sao!' }]}
                >
                    <Rate />
                </Form.Item>
                <Form.Item
                    name="comment"
                    label="Hãy chia sẻ cảm nhận của bạn về sản phẩm"
                    rules={[{ required: true, message: 'Vui lòng viết nhận xét!' }]}
                >
                    <Input.TextArea
                        rows={5}
                        placeholder="Sản phẩm có tốt như bạn mong đợi không?..."
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default ReviewModal;