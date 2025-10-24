import React, { useEffect, useState } from "react";
import { Space, Table, Typography, Descriptions, Modal, Tag, Spin, Form, Select, Input } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useRefund } from "../../hooks/useRefund.ts"; // Đảm bảo đúng đường dẫn
import type { IRefundResponse, IUpdateRefundRequest } from "../../types/refund.type.ts";
import Button from "../../components/common/Button.tsx";
import { SearchOutlined, CheckOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { Title } = Typography;
const { Item } = Descriptions;
const { Option } = Select;


const formatCurrency = (amount: number | null | undefined): string => {
    if (amount === undefined || amount === null) {
        return 'N/A';
    }
    return amount.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
};


const displayDateTime = (dateString: string | undefined | null): string => {
    if (!dateString || dayjs(dateString).year() < 2) return "N/A";
    return dayjs(dateString).format('HH:mm:ss DD/MM/YYYY');
};


const renderStatusTag = (status: string) => {
    let color = 'default';
    switch (status?.toLowerCase()) {
        case 'pending':
            color = 'orange';
            break;
        case 'approved':
            color = 'green';
            break;
        case 'rejected':
            color = 'red';
            break;
        default:
            color = 'default';
    }
    return <Tag color={color}>{status || 'N/A'}</Tag>;
};

const RefundPage: React.FC = () => {
    const {
        listRefundRequest,
        getListRefundRequest,
        updateRefundStatus,
        isLoading
    } = useRefund();

    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    
    const [detailRefund, setDetailRefund] = useState<IRefundResponse | null>(null);
    const [selectedRefund, setSelectedRefund] = useState<IRefundResponse | null>(null);

    const [updateForm] = Form.useForm();


    useEffect(() => {
        getListRefundRequest();
    }, [getListRefundRequest]);


    const handleViewDetail = (record: IRefundResponse) => {
        setDetailRefund(record);
        setIsDetailModalOpen(true);
    };


    const handleOpenUpdateModal = (record: IRefundResponse) => {
        setSelectedRefund(record);
        updateForm.setFieldsValue(record);
        setIsUpdateModalOpen(true);
    };

  
    const handleUpdateSubmit = async (values: { status: string, refundTransactionId: string }) => {
        if (!selectedRefund) return;

        const payload: IUpdateRefundRequest = {
            ...selectedRefund,
            ...values,
            completionDate: dayjs().toISOString(),
            amount: selectedRefund.amount,
            orderId: selectedRefund.orderId,
            userId: selectedRefund.userId,
            reason: selectedRefund.reason,
            id: selectedRefund.id
        };


        await updateRefundStatus(payload);

        setIsUpdateModalOpen(false);
        setSelectedRefund(null);
        updateForm.resetFields();
        
    
        getListRefundRequest();
    };

    const columns: ColumnsType<IRefundResponse> = [
        { title: "ID", dataIndex: "id", key: "id", width: 80 },
        { title: "Mã Đơn hàng", dataIndex: "orderId", key: "orderId", width: 120 },
        { title: "User ID", dataIndex: "userId", key: "userId", width: 100, render: (id: string) => <span className="font-mono text-xs">{id.substring(0, 8)}...</span> },
        { 
            title: "Số tiền HT", 
            dataIndex: "amount", 
            key: "amount", 
            align: 'right', 
            width: 150,
            render: formatCurrency
        },
        { 
            title: "Lý do", 
            dataIndex: "reason", 
            key: "reason", 
            ellipsis: true 
        },
        { 
            title: "Trạng thái", 
            dataIndex: "status", 
            key: "status", 
            width: 120,
            align: 'center',
            render: renderStatusTag
        },
        { 
            title: "Ngày yêu cầu", 
            dataIndex: "requestDate", 
            key: "requestDate", 
            width: 180,
            render: displayDateTime
        },
        {
            title: "Hành động",
            key: "action",
            width: 150,
            align: 'center',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="default"
                        icon={<SearchOutlined />}
                        onClick={() => handleViewDetail(record)}
                        size="small"
                    >
                        Chi tiết
                    </Button>
                    <Button
                        type="primary"
                        icon={<CheckOutlined />}
                        onClick={() => handleOpenUpdateModal(record)}
                        size="small"
                        disabled={record.status.toLowerCase() !== 'pending' || isLoading}
                    >
                        Duyệt
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <Space className="flex justify-between mb-4" style={{ width: '100%' }}>
                <Title level={3} className="text-primary">Quản lý Yêu cầu Hoàn tiền</Title>
            </Space>

            <Table
                bordered
                rowKey="id"
                columns={columns}
                dataSource={listRefundRequest ?? []}
                pagination={{ pageSize: 10 }}
                loading={isLoading}
                scroll={{ x: 'max-content' }}
            />

           
            <Modal
                title="Chi tiết Yêu cầu Hoàn tiền"
                open={isDetailModalOpen}
                onCancel={() => { setIsDetailModalOpen(false); setDetailRefund(null); }}
                footer={[
                    <Button key="close" onClick={() => setIsDetailModalOpen(false)}>
                        Đóng
                    </Button>
                ]}
                width={800}
            >
                <Spin spinning={false}>
                    {detailRefund && (
                        <Descriptions bordered column={2} size="middle" className="mt-4">
                            <Item label="ID Yêu cầu">{detailRefund.id}</Item>
                            <Item label="Mã Đơn hàng">{detailRefund.orderId}</Item>
                            <Item label="User ID" span={2}><span className="font-mono text-xs">{detailRefund.userId}</span></Item>
                            <Item label="Số tiền hoàn">{formatCurrency(detailRefund.amount)}</Item>
                            <Item label="Trạng thái">{renderStatusTag(detailRefund.status)}</Item>
                            <Item label="Lý do yêu cầu" span={2}>
                                <p className="whitespace-pre-wrap">{detailRefund.reason}</p>
                            </Item>
                            <Item label="Ngày yêu cầu">{displayDateTime(detailRefund.requestDate)}</Item>
                            <Item label="Ngày hoàn thành">{displayDateTime(detailRefund.completionDate)}</Item>
                            <Item label="Mã giao dịch hoàn" span={2}>
                                <span className="font-mono text-xs">{detailRefund.refundTransactionId || 'N/A'}</span>
                            </Item>
                        </Descriptions>
                    )}
                </Spin>
            </Modal>
            
           
            <Modal
                title="Cập nhật Trạng thái Hoàn tiền"
                open={isUpdateModalOpen}
                onCancel={() => { setIsUpdateModalOpen(false); setSelectedRefund(null); updateForm.resetFields(); }}
                okText="Cập nhật"
                okButtonProps={{ loading: isLoading }}
                onOk={() => updateForm.submit()}
                destroyOnClose
            >
                <Form form={updateForm} layout="vertical" onFinish={handleUpdateSubmit} initialValues={selectedRefund || { status: 'Pending' }}>
                    <Form.Item label="ID Yêu cầu">
                        <Input value={selectedRefund?.id} disabled />
                    </Form.Item>
                    <Form.Item 
                        label="Trạng thái mới" 
                        name="status" 
                        rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
                    >
                        <Select placeholder="Chọn trạng thái">
                            <Option value="Approved">Duyệt (Approved)</Option>
                            <Option value="Rejected">Từ chối (Rejected)</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item 
                        label="Mã giao dịch hoàn tiền (nếu Duyệt)" 
                        name="refundTransactionId"
                    >
                        <Input placeholder="Nhập mã giao dịch hoàn tiền (nếu có)" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default RefundPage;