import React, { useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Row, Col, Spin } from 'antd';
import { useVerifySeller } from '../../hooks/useVerifySeller.ts';
import { useNavigate } from 'react-router-dom';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import type { ISellerData } from '../../types/seller.type.ts';

const VerifySellerPage: React.FC = () => {
    const { sellers, loading, totalItems, currentPage, getAllSellers } = useVerifySeller();
    const navigate = useNavigate();

    const [pageSize, setPageSize] = useState<number>(10);

    useEffect(() => {
        if (sellers.length === 0 && !loading) {
            getAllSellers(1, pageSize, undefined);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const getStatusInfo = (status: number) => {
        switch (status) {
            case 0:
                return { text: "Chưa xác minh", color: "default" };
            case 1:
                return { text: "Đang chờ duyệt", color: "processing" };
            case 2:
                return { text: "Đã xác minh", color: "success" };
            case 3:
                return { text: "Bị từ chối", color: "error" };
            case 4:
                return { text: "Bị cấm", color: "error" };
            default:
                return { text: "Không xác định", color: "default" };
        }
    };

    const handleTableChange = (pagination: TablePaginationConfig) => {
        const pageNum = pagination.current || 1;
        const size = pagination.pageSize || 10;

        if (size !== pageSize) {
            setPageSize(size);
        }

        getAllSellers(pageNum, size, undefined);
    };

    const columns: ColumnsType<ISellerData> = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
            width: 150,
            render: (text) => <span className="font-mono text-xs">{text}</span>,
        },
        {
            title: "Tên Shop",
            dataIndex: "shopName",
            key: "shopName",
            width: 200,
            render: (text) => <strong>{text}</strong>,
        },
        {
            title: "Email nhận đơn",
            dataIndex: "receiptEmail",
            key: "receiptEmail",
            width: 250,
        },
        {
            title: "Trạng thái",
            dataIndex: "isVerified",
            key: "isVerified",
            width: 150,
            render: (status: number) => {
                const info = getStatusInfo(status);
                return <Tag color={info.color}>{info.text}</Tag>;
            },
        },
        {
            title: "Thao tác",
            key: "action",
            width: 150,
            fixed: 'right',
            render: (_, record) => (
                <Space>
                    <Button
                        type="primary"
                        size="small"
                        onClick={() => navigate(`/admin/sellers/${record.id}`)}
                    >
                        Chi tiết
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div className="p-6">
            <Row gutter={[16, 16]}>
                <Col xs={24}>
                    <Card title="Quản lý Seller" loading={loading}>
                        <Spin spinning={loading}>
                            <Table
                                columns={columns}
                                dataSource={sellers.map((seller) => ({ ...seller, key: seller.id }))}
                                pagination={{
                                    current: currentPage,
                                    pageSize: pageSize,
                                    total: totalItems,
                                    showSizeChanger: true,
                                    showTotal: (total, range) =>
                                        `${range[0]}-${range[1]} của ${total} items`,
                                    pageSizeOptions: ['10', '20', '50', '100'],
                                }}
                                onChange={handleTableChange}
                                scroll={{ x: 1000 }}
                            />
                        </Spin>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default VerifySellerPage;