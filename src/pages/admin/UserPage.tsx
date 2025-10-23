import React, { useEffect, useState } from "react";
import { Space, Table, Typography, Descriptions, Modal } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useUser } from "../../hooks/useUser.ts";
import type { IUserResponse } from "../../types/user.type.ts";
import Button from "../../components/common/Button.tsx";
import dayjs from "dayjs";

const { Title } = Typography;
const { Item } = Descriptions;

const displayDateTime = (dateString: string | undefined | null): string => {
    if (!dateString) return "N/A";
    return dayjs(dateString).format('HH:mm:ss DD/MM/YYYY');
};

const UserPage: React.FC = () => {
    const {
        listUsers,
        getListUsers,
    } = useUser();

    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [detailUser, setDetailUser] = useState<IUserResponse | null>(null);

    useEffect(() => {
        getListUsers();
    }, [getListUsers]);

    const handleViewDetail = (id: string) => {
        const user = listUsers.find(u => u.id === id);

        if (user) {
            setDetailUser(user);
            setIsDetailModalOpen(true);
        }
    };

    const columns: ColumnsType<IUserResponse> = [

        { title: "Tên đăng nhập", dataIndex: "userName", key: "userName", width: 150 },
        { title: "Email", dataIndex: "email", key: "email", width: 250 },

        {
            title: "Vai trò",
            dataIndex: "roles",
            key: "roles",
            width: 150,
            render: (roles: string[]) => (
                <Space wrap>
                    {roles.map(role => (
                        <span
                            key={role}
                            className="inline-block px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-800"
                        >
                            {role}
                        </span>
                    ))}
                </Space>
            )
        },
        {
            title: "Trạng thái",
            dataIndex: "isActive",
            key: "isActive",
            width: 120,
            render: (isActive: boolean) => (
                <span className={isActive ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                    {isActive ? "Hoạt động" : "Bị khóa"}
                </span>
            )
        },
        {
            title: "Ngày Tạo",
            dataIndex: "createdAt",
            key: "createdAt",
            width: 180,
            render: (createdAt: string) => displayDateTime(createdAt)
        },
        {
            title: "Hành động",
            key: "action",
            width: 120,
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        type="default"
                        onClick={() => handleViewDetail(record.id)}
                    >
                        Chi tiết
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <Space className="flex justify-between mb-4" style={{ width: '100%' }}>
                <Title level={3} className="text-primary">Quản lý Người Dùng</Title>
            </Space>

            <Table
                bordered
                rowKey="id"
                columns={columns}
                dataSource={listUsers ?? []}
                pagination={{ pageSize: 10 }}
                scroll={{ x: 'max-content' }}
            />

            <Modal
                title="Chi tiết Người Dùng"
                open={isDetailModalOpen}
                onCancel={() => { setIsDetailModalOpen(false); setDetailUser(null); }}
                footer={[
                    <Button key="close" onClick={() => setIsDetailModalOpen(false)}>
                        Đóng
                    </Button>
                ]}
                width={700}
            >
                {detailUser && (
                    <Descriptions bordered column={2} size="middle" className="mt-4">
                        <Item label="ID" span={2}><span className="font-mono text-xs">{detailUser.id}</span></Item>
                        <Item label="Tên đăng nhập">{detailUser.userName}</Item>
                        <Item label="Vai trò" span={2}>
                            {detailUser.roles.map((role) => (
                                <span
                                    key={role}
                                    className="inline-block px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 mr-2"
                                >
                                    {role}
                                </span>
                            ))}
                        </Item>
                        <Item label="Đăng nhập cuối">{displayDateTime(detailUser.lastLogin)}</Item>
                        <Item label="Trạng thái">
                            <span className={detailUser.isActive ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                                {detailUser.isActive ? "Hoạt động" : "Bị khóa"}
                            </span>
                        </Item>
                        <Item label="Blacklisted">
                            <span className={detailUser.isBlacklisted ? "text-red-500 font-medium" : "text-gray-500"}>
                                {detailUser.isBlacklisted ? "YES" : "NO"}
                            </span>
                        </Item>
                        <Item label="Ngày Tạo">{displayDateTime(detailUser.createdAt)}</Item>
                        <Item label="Email">{detailUser.email}</Item>
                    </Descriptions>
                )}
            </Modal>
        </div>
    );
};

export default UserPage;