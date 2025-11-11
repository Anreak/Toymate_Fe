import React from 'react';
import {Button, Form, Input, Modal, Radio} from 'antd';
import {useRefund} from "../../../hooks/useRefund.ts";
import {useSelector} from "react-redux";
import {getUserId} from "../../../store/reducers/auth.ts";
import {formatVND} from "../../../utils/helpers.ts";

interface RefundRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
    orderId: number | null;
    amount: number | undefined;
}

type FormValues = {
    reasonType: string;
    customReason?: string;
};

const REASONS = [
    {label: 'Sản phẩm bị lỗi / hỏng / không hoạt động', value: 'Sản phẩm lỗi/hỏng/không hoạt động'},
    {label: 'Giao sai sản phẩm / thiếu phụ kiện', value: 'Giao sai sản phẩm/thiếu phụ kiện'},
    {label: 'Hàng không giống mô tả / hình ảnh', value: 'Hàng không giống mô tả/hình ảnh'},
    {label: 'Đóng gói kém / hư hỏng khi vận chuyển', value: 'Đóng gói kém/hư hỏng khi vận chuyển'},
    {label: 'Giao quá chậm / quá thời gian cam kết', value: 'Giao quá chậm/quá thời gian cam kết'},
    {label: 'Đơn hàng bị trùng / đặt nhầm', value: 'Đơn hàng bị trùng/đặt nhầm'},
    {label: 'Không còn nhu cầu', value: 'Không còn nhu cầu'},
    {label: 'Khác (nhập lý do)', value: 'OTHER'},
];

const RefundRequestModal: React.FC<RefundRequestModalProps> = ({isOpen, onClose, orderId, amount}) => {
    const [form] = Form.useForm<FormValues>();
    const {isLoading, createRefundRequest} = useRefund();
    const id = useSelector(getUserId);

    const selectedReason = Form.useWatch('reasonType', form);

    const handleFinish = async (values: FormValues) => {
        if (!orderId) return;
        if (!amount) return;

        const finalReason =
            values.reasonType === 'OTHER' ? (values.customReason ?? '').trim() : values.reasonType;

        if (!finalReason) return;

        const success = await createRefundRequest({
            orderId,
            userId: id,
            reason: finalReason,
            amount,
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
            title={`Yêu cầu hoàn tiền cho Đơn hàng #${orderId ?? ''}`}
            open={isOpen}
            onCancel={handleCancel}
            footer={[
                <Button key="back" onClick={handleCancel}>Hủy</Button>,
                <Button key="submit" type="primary" danger loading={isLoading} onClick={() => form.submit()}>
                    Gửi Yêu Cầu
                </Button>,
            ]}
        >
            {/* Hiển thị số tiền hoàn */}
            {typeof amount === 'number' && (
                <div className="mb-3">
                    <span className="text-gray-600">Số tiền dự kiến hoàn: </span>
                    <strong>{formatVND(amount)}</strong>
                </div>
            )}

            <Form form={form} layout="vertical" onFinish={handleFinish}>
                <p className="mb-2">
                    Vui lòng chọn lý do hoàn tiền. Nếu không có trong danh sách, hãy chọn <b>Khác</b> và nhập mô tả chi
                    tiết.
                </p>

                <Form.Item
                    name="reasonType"
                    label="Lý do yêu cầu hoàn tiền"
                    rules={[{required: true, message: 'Vui lòng chọn lý do!'}]}
                >
                    <Radio.Group className="!grid !grid-cols-1 gap-2">
                        {REASONS.map(r => (
                            <Radio key={r.value} value={r.value}>
                                {r.label}
                            </Radio>
                        ))}
                    </Radio.Group>
                </Form.Item>

                {selectedReason === 'OTHER' && (
                    <Form.Item
                        name="customReason"
                        label="Mô tả lý do khác"
                        rules={[{required: true, message: 'Vui lòng nhập lý do chi tiết!'}]}
                    >
                        <Input.TextArea
                            rows={5}
                            placeholder="Ví dụ: Sản phẩm có lỗi kỹ thuật hiếm gặp ở nút nguồn, v.v."
                        />
                    </Form.Item>
                )}
            </Form>
        </Modal>
    );
};

export default RefundRequestModal;
