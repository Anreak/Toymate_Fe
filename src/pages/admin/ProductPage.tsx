import React, { useEffect, useState } from "react";
import { Space, Table, Typography, Descriptions, Modal, Tag, Spin, Image } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useProducts } from "../../hooks/useProduct.ts";
import type { IProductDetailSummary, IProductImage } from "../../types/product.type.ts";
import Button from "../../components/common/Button.tsx";
import { SearchOutlined, DeleteOutlined } from "@ant-design/icons";

const { Title } = Typography;
const { Item } = Descriptions;

const formatCurrency = (amount: number | null | undefined): string => {
    if (amount === undefined || amount === null) {
        return 'N/A';
    }
    return amount.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
};

const ProductPage: React.FC = () => {
    const {
        allProducts,
        getAllProdcut,
        getProductDetailById,
        deleteProduct // Destructure hàm xóa từ hook
    } = useProducts();

    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [detailProductData, setDetailProductData] = useState<IProductDetailSummary | null>(null);
    const [loadingTable, setLoadingTable] = useState(false);
    const [loadingDetail, setLoadingDetail] = useState(false);

    useEffect(() => {
        const loadProducts = async () => {
            setLoadingTable(true);
            await getAllProdcut();
            setLoadingTable(false);
        };
        loadProducts();
    }, [getAllProdcut]);

    const handleViewDetail = async (id: number) => {
        setDetailProductData(null);
        setIsDetailModalOpen(true);
        setLoadingDetail(true);

        const detail = await getProductDetailById(id);

        setDetailProductData(detail);
        setLoadingDetail(false);
    };

    const handleCloseDetailModal = () => {
        setIsDetailModalOpen(false);
        setDetailProductData(null);
    };

    // HÀM XỬ LÝ XÓA SẢN PHẨM
    const handleDelete = (id: number, name: string) => {
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa sản phẩm "${name}" (ID: ${id})?`,
            okText: 'Xóa',
            okType: 'danger',
            cancelText: 'Hủy',
            onOk: async () => {
                setLoadingTable(true); // Hiển thị loading khi đang xóa
                await deleteProduct(id);
                // Sau khi xóa thành công, tải lại danh sách
                await getAllProdcut();
                setLoadingTable(false);
            },
            onCancel() {
                // Hủy không làm gì cả
            },
        });
    };


    const columns: ColumnsType<IProductDetailSummary> = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
            width: 80
        },
        {
            title: "Tên SP",
            dataIndex: "name",
            key: "name",
            width: 200,
            ellipsis: true,
        },
        {
            title: "Danh mục",
            dataIndex: "categoryName",
            key: "categoryName",
            width: 150
        },
        {
            title: "Giá",
            dataIndex: "price",
            key: "price",
            align: 'right',
            width: 120,
            render: (price: number) => formatCurrency(price)
        },
        {
            title: "Tồn kho",
            dataIndex: "quantity",
            key: "quantity",
            width: 100,
            align: 'center',
        },
        {
            title: "Đã bán",
            dataIndex: "soldItem",
            key: "soldItem",
            width: 100,
            align: 'center',
        },
        {
            title: "Trạng thái",
            dataIndex: "isAvailable",
            key: "isAvailable",
            width: 120,
            align: 'center',
            render: (isAvailable: boolean) => (
                <Tag color={isAvailable ? "green" : "red"}>
                    {isAvailable ? "Đang bán" : "Ngừng bán"}
                </Tag>
            )
        },
        {
            title: "Cấm",
            dataIndex: "isBanned",
            key: "isBanned",
            width: 120,
            align: 'center',
            render: (isBanned: boolean) => (
                <Tag color={isBanned ? "red" : "green"}>
                    {isBanned ? "Đã cấm" : "Không"}
                </Tag>
            )
        },
        {
            title: "Hành động",
            key: "action",
            width: 180,
            align: 'center',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="default"
                        icon={<SearchOutlined />}
                        onClick={() => handleViewDetail(record.id)}
                        size="small"
                    >
                        Chi tiết
                    </Button>
                    <Button
                        type="primary"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleDelete(record.id, record.name)}
                        size="small"
                        loading={loadingTable} // Tắt nút khi bảng đang loading
                    >
                        Xóa
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <Space className="flex justify-between mb-4" style={{ width: '100%' }}>
                <Title level={3} className="text-primary">Quản lý Sản Phẩm</Title>
            </Space>

            <Table
                bordered
                rowKey="id"
                columns={columns}
                dataSource={allProducts ?? []}
                pagination={{ pageSize: 10 }}
                loading={loadingTable}
                scroll={{ x: 'max-content' }}
            />

            <Modal
                title="Chi tiết Sản Phẩm"
                open={isDetailModalOpen}
                onCancel={handleCloseDetailModal}
                footer={[
                    <Button key="close" onClick={handleCloseDetailModal}>
                        Đóng
                    </Button>
                ]}
                width={900}
            >
                <Spin spinning={loadingDetail}>
                    {detailProductData && (
                        <div className="space-y-6">
                            <Descriptions bordered column={2} size="middle" className="mt-4">
                                <Item label="ID Sản phẩm" span={2}>
                                    <span className="font-mono text-xs">{detailProductData.id}</span>
                                </Item>
                                <Item label="Tên Sản phẩm">{detailProductData.name}</Item>
                                <Item label="Danh mục">{detailProductData.categoryName}</Item>
                                <Item label="Giá bán">{formatCurrency(detailProductData.price)}</Item>
                                <Item label="Tồn kho">{detailProductData.quantity}</Item>
                                <Item label="Đã bán">{detailProductData.soldItem}</Item>
                                <Item label="Cân nặng (kg)">{detailProductData.weight} kg</Item>
                                <Item label="ID Người bán">{detailProductData.sellerId}</Item>
                                <Item label="Tên Người bán">{detailProductData.sellerName}</Item>
                                <Item label="Trạng thái" span={2}>
                                    <Tag color={detailProductData.isAvailable ? "green" : "red"}>
                                        {detailProductData.isAvailable ? "Đang bán" : "Ngừng bán"}
                                    </Tag>
                                </Item>
                                <Item label="Cấm" span={2}>
                                    <Tag color={detailProductData.isBanned ? "red" : "green"}>
                                        {detailProductData.isBanned ? "Bị cấm" : "Không"}
                                    </Tag>
                                </Item>
                                <Item label="Mô tả" span={2}>
                                    <p className="whitespace-pre-wrap">{detailProductData.description}</p>
                                </Item>
                            </Descriptions>

                            <Title level={4} className="mt-6 mb-3">Hình ảnh</Title>
                            {detailProductData.images.length > 0 ? (
                                <Image.PreviewGroup>
                                    <Space wrap size={16}>
                                        {detailProductData.images.sort((a, b) => a.displayOrder - b.displayOrder).map((img: IProductImage) => (
                                            <div key={img.id} className="w-24 h-24 border rounded-lg overflow-hidden flex items-center justify-center">
                                                <Image
                                                    width={96}
                                                    height={96}
                                                    src={img.imageUrl}
                                                    alt={`Ảnh ${img.displayOrder}`}
                                                    style={{ objectFit: 'cover' }}
                                                />
                                            </div>
                                        ))}
                                    </Space>
                                </Image.PreviewGroup>
                            ) : (
                                <p className="text-gray-500">Không có hình ảnh</p>
                            )}
                        </div>
                    )}
                    {!detailProductData && !loadingDetail && isDetailModalOpen && (
                        <p className="text-red-500">Không tìm thấy chi tiết sản phẩm.</p>
                    )}
                </Spin>
            </Modal>
        </div>
    );
};

export default ProductPage;