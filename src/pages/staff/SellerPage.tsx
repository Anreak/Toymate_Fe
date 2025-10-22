import React, { useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Row, Col, Select, Spin } from 'antd';
import { useStaff } from '../../hooks/useStaff.ts';
import { useNavigate } from 'react-router-dom';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import type { ISellerData } from '../../types/seller.type.ts';

const StaffPage: React.FC = () => {
  const { sellers, loading, totalItems, currentPage, getAllSellers } = useStaff();
  const navigate = useNavigate();
  const [pageSize, setPageSize] = useState<number>(10);
  const [filterStatus, setFilterStatus] = useState<boolean | undefined>(undefined);
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  useEffect(() => {
    getAllSellers(1, pageSize, filterStatus);
  }, [filterStatus]);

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
      title: "Mô tả",
      dataIndex: "description",
      key: "description",
      width: 250,
      render: (text) => <span className="text-gray-600">{text}</span>,
    },
    {
      title: "Email nhận đơn",
      dataIndex: "receiptEmail",
      key: "receiptEmail",
      width: 200,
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
      render: (_, record) => (
        <Space>
          <Button type="primary" size="small" onClick={() => navigate(`/staff/sellers/${record.id}`)}>
            Chi tiết
          </Button>
        </Space>
      ),
    },
  ];

  const handleTableChange = (pagination: TablePaginationConfig) => {
    const pageNum = pagination.current || 1;
    const pageSize = pagination.pageSize || 10;
    setPageSize(pageSize);
    getAllSellers(pageNum, pageSize, filterStatus);
  };

  const handleFilterChange = (value: string | undefined) => {
    setSelectedFilter(value || "all");
    const status = value === 'all' ? undefined : value === 'pending' ? true : undefined;
    setFilterStatus(status);
  };

  return (
    <div className="p-6">
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card title="Quản lý Seller" loading={loading}>
            <Row gutter={[16, 16]} className="mb-4">
              <Col xs={24} md={6}>
                <Select
                  style={{ width: '100%' }}
                  placeholder="Lọc theo trạng thái"
                  value={selectedFilter}
                  onChange={handleFilterChange}
                  options={[
                    { label: "Tất cả", value: "all" },
                    { label: "Đang chờ duyệt", value: "pending" },
                  ]}
                />
              </Col>
            </Row>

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
                scroll={{ x: 1200 }}
              />
            </Spin>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default StaffPage;
