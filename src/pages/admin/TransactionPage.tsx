import React, { useEffect, useState } from "react";
import { Form, Input, InputNumber, Modal, Space, Table, Typography, Descriptions } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useTransaction } from "../../hooks/useTransaction.ts";
import type { ITransactionResponse, IUpdateTransactionRequest } from "../../types/transaction.type.ts";
import Button from "../../components/common/Button.tsx";
import dayjs from "dayjs";

const { Title } = Typography;
const { Item } = Descriptions;

// --- Định nghĩa Kiểu dữ liệu cho Form ---
interface ITransactionFormValues {
    id: number;
    sellerOrdersId: number;
    sellerId: number;
    transactionType: string;
    amount: number;
    platformFee: number;
    taxAmount: number;
    netSellerAmount: number;
    paymentGatewayRef: string;
}

// Hàm định dạng tiền tệ (An toàn)
const formatCurrency = (amount: number | null | undefined): string => {
    if (amount === undefined || amount === null) {
        return 'N/A';
    }
    return amount.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
};

// Hàm định dạng ngày tháng hiển thị thân thiện
const displayDateTime = (dateString: string | undefined | null): string => {
    if (!dateString) return "N/A";
    return dayjs(dateString).format('HH:mm:ss DD/MM/YYYY');
};


const TransactionPage: React.FC = () => {
    const {
        listTransactions,
        getListTransactions,
        updateTransaction,
        deleteTransaction,
        getTransactionById // Hàm lấy chi tiết
    } = useTransaction();

    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

    const [updateForm] = Form.useForm<ITransactionFormValues>();

    const [selectedTransaction, setSelectedTransaction] = useState<ITransactionResponse | null>(null);
    const [detailTransaction, setDetailTransaction] = useState<ITransactionResponse | null>(null);

    useEffect(() => {
        getListTransactions().then();
    }, [getListTransactions]);

    // --- Logic Xử lý Detail (Sử dụng getTransactionById) ---
    const handleViewDetail = async (id: number) => {
        const transaction = await getTransactionById(id);
        if (transaction) {
            setDetailTransaction(transaction);
            setIsDetailModalOpen(true);
        } else {
            setDetailTransaction(null);
            // Thông báo lỗi được xử lý trong hook, nếu cần thêm UI thông báo tại đây:
            // notification.error({message: "Lỗi", description: "Không thể tải chi tiết giao dịch."});
        }
    };

    // --- Logic Xử lý Update ---
    const handleUpdate = async (values: ITransactionFormValues) => {
        if (selectedTransaction) {
            const formattedValues: IUpdateTransactionRequest = {
                ...values,
                id: selectedTransaction.id,
            } as IUpdateTransactionRequest;

            await updateTransaction(formattedValues); // Thành công được xử lý trong useTransaction

            setIsUpdateModalOpen(false);
            updateForm.resetFields();
            setSelectedTransaction(null);
            await getListTransactions();
        }
    };

    // --- Logic Xử lý Delete ---
    const handleDelete = async (id: number) => {
        await deleteTransaction(id); // Thành công được xử lý trong useTransaction
        await getListTransactions();
    };

    // --- Định nghĩa Cột Bảng ---

    const columns: ColumnsType<ITransactionResponse> = [
        { title: "ID", dataIndex: "id", key: "id", width: 80 },
        { title: "Loại Giao Dịch", dataIndex: "transactionType", key: "transactionType" },
        {
            title: "Tổng Tiền", dataIndex: "amount", key: "amount", align: 'right',
            render: (amount: number) => formatCurrency(amount)
        },
        {
            title: "Lợi Nhuận Ròng", dataIndex: "netSellerAmount", key: "netSellerAmount", align: 'right',
            render: (netSellerAmount: number) => formatCurrency(netSellerAmount)
        },
        { title: "Mã Cổng TT", dataIndex: "paymentGatewayRef", key: "paymentGatewayRef", width: 150 },
        {
            title: "Ngày Tạo", dataIndex: "createdAt", key: "createdAt", width: 180,
            render: (createdAt: string) => displayDateTime(createdAt)
        },
        {
            title: "Trạng thái", dataIndex: "isReversed", key: "isReversed", width: 100,
            render: (isReversed: boolean) => (
                <span className={isReversed ? "text-red-500 font-medium" : "text-green-500 font-medium"}>
                    {isReversed ? "Đã đảo ngược" : "Hoàn tất"}
                </span>
            )
        },
        {
            title: "Hành động",
            key: "action",
            width: 220,
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        type="default"
                        onClick={() => handleViewDetail(record.id)}
                    >
                        Chi tiết
                    </Button>
                    <Button
                        type="primary"
                        onClick={() => {
                            setSelectedTransaction(record);
                            // Set giá trị form cho các trường có thể sửa đổi
                            updateForm.setFieldsValue(record);
                            setIsUpdateModalOpen(true);
                        }}
                    >
                        Sửa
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
                <Title level={3} className="text-primary">Quản lý Giao Dịch</Title>
            </Space>

            <Table
                bordered
                rowKey="id"
                columns={columns}
                dataSource={listTransactions}
                pagination={{ pageSize: 10 }}
            />

            {/* Modal Xem chi tiết */}
            <Modal
                title="Chi tiết Giao Dịch"
                open={isDetailModalOpen}
                onCancel={() => { setIsDetailModalOpen(false); setDetailTransaction(null); }}
                footer={[
                    <Button key="close" onClick={() => setIsDetailModalOpen(false)}>
                        Đóng
                    </Button>
                ]}
                width={900}
            >
                {detailTransaction && (
                    <Descriptions bordered column={2} size="middle" className="mt-4">
                        {/* Cột 1: Thông tin cơ bản */}
                        <Item label="ID">{detailTransaction.id}</Item>
                        <Item label="Loại Giao Dịch">{detailTransaction.transactionType}</Item>

                        {/* Cột 2: Tham chiếu */}
                        <Item label="ID Đơn hàng Bán">{detailTransaction.sellerOrdersId}</Item>
                        <Item label="Mã Cổng TT">{detailTransaction.paymentGatewayRef}</Item>

                        {/* Cột 3: Tiền tệ */}
                        <Item label="Tổng Tiền Giao Dịch">{formatCurrency(detailTransaction.amount)}</Item>
                        <Item label="Phí Nền tảng">{formatCurrency(detailTransaction.platformFee)}</Item>

                        {/* Cột 4: Lợi nhuận */}
                        <Item label="Thuế">{formatCurrency(detailTransaction.taxAmount)}</Item>
                        <Item label="Lợi Nhuận Ròng">{formatCurrency(detailTransaction.netSellerAmount)}</Item>

                        {/* Cột 5: Metadata */}
                        <Item label="ID Người bán">{detailTransaction.sellerId}</Item>
                        <Item label="Người bán (Tên)" span={1}>
                            {detailTransaction.seller || 'N/A'}
                        </Item>

                        {/* Cột 6: Thời gian & Trạng thái */}
                        <Item label="Ngày Tạo">{displayDateTime(detailTransaction.createdAt)}</Item>
                        <Item label="Trạng thái Đảo ngược">
                            <span className={detailTransaction.isReversed ? "text-red-500 font-medium" : "text-green-500 font-medium"}>
                                {detailTransaction.isReversed ? "ĐÃ ĐẢO NGƯỢC" : "BÌNH THƯỜNG"}
                            </span>
                        </Item>

                        {/* Trường cuối cùng, chiếm 2 cột nếu cần */}
                        <Item label="Chi tiết Đơn hàng" span={2}>
                            {detailTransaction.sellerOrders || 'N/A'}
                        </Item>
                    </Descriptions>
                )}
            </Modal>


            {/* Modal Cập nhật */}
            <Modal
                title="Cập nhật Giao Dịch (Chỉ dùng cho Debug/Admin)"
                open={isUpdateModalOpen}
                onCancel={() => {
                    setIsUpdateModalOpen(false);
                    setSelectedTransaction(null);
                    updateForm.resetFields();
                }}
                okText="Cập nhật"
                cancelText="Hủy"
                onOk={() => updateForm.submit()}
                destroyOnClose
            >
                <Form form={updateForm} layout="vertical" onFinish={handleUpdate}>
                    <Form.Item label="ID" name="id">
                        <Input disabled />
                    </Form.Item>
                    <Form.Item label="ID Đơn hàng Bán" name="sellerOrdersId" rules={[{ required: true }]}>
                        <InputNumber style={{ width: '100%' }} disabled />
                    </Form.Item>
                    <Form.Item label="Loại Giao Dịch" name="transactionType" rules={[{ required: true }]}>
                        <Input placeholder="Ví dụ: SALE, REFUND" />
                    </Form.Item>
                    <Form.Item label="Tổng Tiền" name="amount" rules={[{ required: true }]}>
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item label="Phí Nền tảng" name="platformFee">
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item label="Mã Cổng TT" name="paymentGatewayRef" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default TransactionPage;