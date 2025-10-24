import React, { useEffect, useState } from "react";
import { Space, Table, Typography, Descriptions, Modal, Tag, Spin } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useTicket } from "../../hooks/useTicket.ts"; // Đảm bảo đúng đường dẫn
import type { ISupportTicketResponse } from "../../types/support-ticket.type.ts";
import Button from "../../components/common/Button.tsx";
import { SearchOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { Title } = Typography;
const { Item } = Descriptions;

// Hàm tiện ích để định dạng ngày giờ
const displayDateTime = (dateString: string | undefined | null): string => {
    // Tránh hiển thị giá trị ngày tháng mặc định của C# (.NET)
    if (!dateString || dateString === '0001-01-01T00:00:00') return "N/A";
    return dayjs(dateString).format('HH:mm:ss DD/MM/YYYY');
};

// Hàm tiện ích để hiển thị trạng thái bằng Tag của Ant Design
const renderStatusTag = (status: string) => {
    if (!status) return <Tag>N/A</Tag>;

    let color = 'default';
    switch (status.toLowerCase()) {
        case 'open':
            color = 'blue';
            break;
        case 'closed':
            color = 'green';
            break;
        case 'pending':
            color = 'orange';
            break;
        case 'resolved':
            color = 'purple';
            break;
        default:
            color = 'default';
    }
    return <Tag color={color}>{status}</Tag>;
};

const SupportTicketPage: React.FC = () => {
    const {
        listTicket,
        getListTickets,
        getTicketById
    } = useTicket(); // Sử dụng hook đã đổi tên thành useTicket

    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [detailTicketData, setDetailTicketData] = useState<ISupportTicketResponse | null>(null);
    const [loadingTable, setLoadingTable] = useState(false);
    const [loadingDetail, setLoadingDetail] = useState(false);

    // Load danh sách tickets khi component mount
    useEffect(() => {
        const loadTickets = async () => {
            setLoadingTable(true);
            await getListTickets();
            setLoadingTable(false);
        };
        loadTickets();
    }, [getListTickets]);

    // Xử lý xem chi tiết ticket
    const handleViewDetail = async (id: number) => {
        setDetailTicketData(null); // Xóa dữ liệu cũ
        setIsDetailModalOpen(true);
        setLoadingDetail(true);

        // getTicketById trả về ISupportTicketResponse | null
        const detail = await getTicketById(id);

        setDetailTicketData(detail);
        setLoadingDetail(false);
    };

    const handleCloseDetailModal = () => {
        setIsDetailModalOpen(false);
        setDetailTicketData(null);
    };

    // Định nghĩa cột cho bảng tickets
    const columns: ColumnsType<ISupportTicketResponse> = [
        { title: "ID", dataIndex: "id", key: "id", width: 20 },
        { title: "Người dùng", dataIndex: "userName", key: "userName", width: 180 },
        {
            title: "Tiêu đề",
            dataIndex: "subject",
            key: "subject",
            ellipsis: true,
            width: 250
        },
        {
            title: "Trạng thái",
            dataIndex: "status",
            key: "status",
            width: 100,
            align: 'center',
            render: renderStatusTag
        },
        {
            title: "Ngày tạo",
            dataIndex: "createdAt",
            key: "createdAt",
            width: 180,
            render: displayDateTime
        },
        {
            title: "Ngày đóng",
            dataIndex: "closedAt",
            key: "closedAt",
            width: 180,
            render: displayDateTime
        },
        {
            title: "Hành động",
            key: "action",
            width: 90,
            align: 'center',
            render: (_, record) => (
                <Button
                    type="default"
                    icon={<SearchOutlined />}
                    onClick={() => handleViewDetail(record.id)}
                    size="small"
                >
                    Chi tiết
                </Button>
            ),
        },
    ];

    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <Space className="flex justify-between mb-4" style={{ width: '100%' }}>
                <Title level={3} className="text-primary">Quản lý Ticket Hỗ Trợ</Title>
            </Space>

            <Table
                bordered
                rowKey="id"
                columns={columns}
                dataSource={listTicket ?? []} // Đảm bảo dataSource là mảng
                pagination={{ pageSize: 10 }}
                loading={loadingTable}
                scroll={{ x: 'max-content' }}
            />

            {/* Modal Chi tiết Ticket */}
            <Modal
                title="Chi tiết Ticket Hỗ Trợ"
                open={isDetailModalOpen}
                onCancel={handleCloseDetailModal}
                footer={[
                    <Button key="close" onClick={handleCloseDetailModal}>
                        Đóng
                    </Button>
                ]}
                width={800}
            >
                <Spin spinning={loadingDetail}>
                    {detailTicketData && (
                        <Descriptions bordered column={1} size="middle" className="mt-4">
                            <Item label="ID Ticket">{detailTicketData.id}</Item>
                            <Item label="Trạng thái">
                                {renderStatusTag(detailTicketData.status)}
                            </Item>
                            <Item label="Người dùng (ID)">{detailTicketData.userId}</Item>
                            <Item label="Tên người dùng">{detailTicketData.userName}</Item>
                            <Item label="Ngày tạo">{displayDateTime(detailTicketData.createdAt)}</Item>
                            <Item label="Ngày đóng">{displayDateTime(detailTicketData.closedAt)}</Item>
                            <Item label="Tiêu đề">{detailTicketData.subject}</Item>
                            <Item label="Mô tả" span={1}>
                                {/* Giả sử description là chuỗi dài và cần hiển thị nhiều dòng */}
                                <p className="whitespace-pre-wrap">{detailTicketData.description}</p>
                            </Item>
                        </Descriptions>
                    )}
                    {/* Hiển thị thông báo lỗi khi không tìm thấy dữ liệu và không còn loading */}
                    {!detailTicketData && !loadingDetail && isDetailModalOpen && (
                        <p className="text-red-500">Không tìm thấy chi tiết ticket.</p>
                    )}
                </Spin>
            </Modal>
        </div>
    );
};

export default SupportTicketPage;