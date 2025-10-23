import React, { useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Row, Col, Modal, Form, Input, InputNumber, Switch, Popconfirm, Select, Image, Spin, Upload, message } from 'antd';
import { useStaff } from '../../hooks/useStaff.ts';
import { useCategory } from '../../hooks/useCategory.ts';
import { useFile } from '../../hooks/useFile.ts';
import { EditOutlined, DeleteOutlined, PlusOutlined, CameraOutlined } from '@ant-design/icons';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import type { ISellerProductSummary } from '../../types/product.type.ts';

const SellerProductPage: React.FC = () => {
  const { sellerProducts, loading, sellerProductDetail, getSellerProducts, getSellerProductDetail, updateProduct, deleteProduct, createProduct } = useStaff();
  const { listCategories, getListCategories } = useCategory();
  const { uploadProductImage } = useFile();
  
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ISellerProductSummary | null>(null);
  const [createForm] = Form.useForm();
  const [editForm] = Form.useForm();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [uploadLoading, setUploadLoading] = useState(false);

  useEffect(() => {
    getListCategories();
    getSellerProducts();
  }, []);

  const handleCreateProduct = () => {
    createForm.resetFields();
    setCreateModalOpen(true);
  };

  const handleSaveCreate = async () => {
    try {
      const values = await createForm.validateFields();
      await createProduct({
        categoryId: values.categoryId,
        name: values.name,
        description: values.description || '',
        price: values.price,
        weight: values.weight || 0,
        isAvailable: values.isAvailable || true,
      });
      setCreateModalOpen(false);
      createForm.resetFields();
      await getSellerProducts();
    } catch (error) {
      console.error('Form validation failed:', error);
    }
  };

  const handleEdit = (record: ISellerProductSummary) => {
    setEditingProduct(record);
    editForm.setFieldsValue({
      name: record.name,
      description: record.description,
      price: record.price,
      categoryId: record.categoryId,
      weight: record.weight,
      isAvailable: record.isAvailable,
    });
    setEditModalOpen(true);
  };

  const handleSaveEdit = async () => {
    try {
      const values = await editForm.validateFields();
      if (editingProduct) {
        const success = await updateProduct(String(editingProduct.id), values);
        if (success) {
          setEditModalOpen(false);
          editForm.resetFields();
          await getSellerProducts();
          message.success('Cập nhật sản phẩm thành công!');
        }
      }
    } catch (error) {

        }
  };

  // Delete product
  const handleDelete = async (productId: number) => {
    const success = await deleteProduct(String(productId));
    if (success) {
      await getSellerProducts();
    }
  };

  // View product detail with images
  const handleViewDetail = async (record: ISellerProductSummary) => {
    setEditingProduct(record);
    await getSellerProductDetail(String(record.id));
    setDetailModalOpen(true);
  };

  const handleImageUpload = async (file: File) => {
    if (!editingProduct) return;
    
    setUploadLoading(true);
    try {
      await uploadProductImage(file, String(editingProduct.id));
      message.success('Upload ảnh thành công!');
      await getSellerProductDetail(String(editingProduct.id));
    } catch (error) {
      message.error('Upload ảnh thất bại!');
    } finally {
      setUploadLoading(false);
    }
  };

  // Table columns
  const columns: ColumnsType<ISellerProductSummary> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'Tên Sản Phẩm',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: 'Danh Mục',
      dataIndex: 'categoryName',
      key: 'categoryName',
      width: 150,
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price) => <span className="text-green-600 font-semibold">{price.toLocaleString()} đ</span>,
    },
    {
      title: 'Số Lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 100,
    },
    {
      title: 'Đã Bán',
      dataIndex: 'soldItem',
      key: 'soldItem',
      width: 100,
    },
    {
      title: 'Trạng Thái',
      dataIndex: 'isAvailable',
      key: 'isAvailable',
      width: 120,
      render: (isAvailable: boolean) => (
        <Tag color={isAvailable ? 'success' : 'error'}>
          {isAvailable ? 'Còn bán' : 'Ngưng bán'}
        </Tag>
      ),
    },
    {
      title: 'Thao Tác',
      key: 'action',
      width: 200,
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            className="!bg-gray-300 !text-white hover:bg-blue-600"
            size="small"
            icon={<CameraOutlined />}
            onClick={() => handleViewDetail(record)}
          >
            Ảnh
          </Button>
          <Button
            type="primary"
            className="!bg-blue-500 hover:bg-blue-600"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Ngừng bán"
            description="Bạn chắc chắn muốn ngừng bán sản phẩm này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xác nhận"
            cancelText="Hủy"
          >
            <Button type="primary" danger size="small" icon={<DeleteOutlined />}>
              Ngừng Bán
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // Handle table pagination
  const handleTableChange = (pagination: TablePaginationConfig) => {
    setCurrentPage(pagination.current || 1);
    setPageSize(pagination.pageSize || 10);
  };

  return (
    <div className="p-6">
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card
            title="Quản Lý Sản Phẩm"
            extra={
              <Button type="primary" icon={<PlusOutlined />} onClick={handleCreateProduct}>
                Thêm Sản Phẩm
              </Button>
            }
            loading={loading}
          >
            <Table
              columns={columns}
              dataSource={sellerProducts.map((product) => ({
                ...product,
                key: product.id,
              }))}
              pagination={{
                current: currentPage,
                pageSize: pageSize,
                total: sellerProducts.length,
                showSizeChanger: true,
                pageSizeOptions: ['10', '20', '50'],
                showTotal: (total) => `Tổng: ${total} sản phẩm`,
              }}
              onChange={handleTableChange}
              scroll={{ x: 1200 }}
              loading={loading}
            />
          </Card>
        </Col>
      </Row>

      {/* Create Product Modal */}
      <Modal
        title="Tạo Sản Phẩm Mới"
        open={createModalOpen}
        onOk={handleSaveCreate}
        onCancel={() => {
          setCreateModalOpen(false);
          createForm.resetFields();
        }}
        width={600}
        okText="Tạo"
        cancelText="Hủy"
      >
        <Form form={createForm} layout="vertical" autoComplete="off">
          <Form.Item
            label="Tên Sản Phẩm"
            name="name"
            rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm' }]}
          >
            <Input placeholder="Nhập tên sản phẩm" />
          </Form.Item>

          <Form.Item label="Mô Tả" name="description">
            <Input.TextArea rows={3} placeholder="Nhập mô tả sản phẩm" />
          </Form.Item>

          <Form.Item
            label="Danh Mục"
            name="categoryId"
            rules={[{ required: true, message: 'Vui lòng chọn danh mục' }]}
          >
            <Select placeholder="Chọn danh mục" loading={!listCategories.length}>
              {listCategories.map((cat) => (
                <Select.Option key={cat.id} value={cat.id}>
                  {cat.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item
                label="Giá"
                name="price"
                rules={[{ required: true, message: 'Vui lòng nhập giá' }]}
              >
                <InputNumber min={0} className="w-full" placeholder="0" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Cân Nặng (kg)" name="weight">
                <InputNumber min={0} step={0.1} className="w-full" placeholder="0" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="Còn Bán" name="isAvailable" valuePropName="checked" initialValue={true}>
            <Switch />
          </Form.Item>
        </Form>
      </Modal>

      {/* Edit Modal */}
      <Modal
        title="Chỉnh Sửa Sản Phẩm"
        open={editModalOpen}
        onOk={handleSaveEdit}
        onCancel={() => {
          setEditModalOpen(false);
          editForm.resetFields();
        }}
        width={600}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Form form={editForm} layout="vertical" autoComplete="off">
          <Form.Item
            label="Tên Sản Phẩm"
            name="name"
            rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm' }]}
          >
            <Input placeholder="Nhập tên sản phẩm" />
          </Form.Item>

          <Form.Item label="Mô Tả" name="description">
            <Input.TextArea rows={3} placeholder="Nhập mô tả sản phẩm" />
          </Form.Item>

          <Form.Item
            label="Danh Mục"
            name="categoryId"
            rules={[{ required: true, message: 'Vui lòng chọn danh mục' }]}
          >
            <Select placeholder="Chọn danh mục" loading={!listCategories.length}>
              {listCategories.map((cat) => (
                <Select.Option key={cat.id} value={cat.id}>
                  {cat.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item
                label="Giá"
                name="price"
                rules={[{ required: true, message: 'Vui lòng nhập giá' }]}
              >
                <InputNumber min={0} className="w-full" placeholder="0" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Cân Nặng (kg)" name="weight">
                <InputNumber min={0} step={0.1} className="w-full" placeholder="0" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="Còn Bán" name="isAvailable" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Form>
      </Modal>

      {/* Image Detail Modal */}
      <Modal
        title="Quản Lý Ảnh Sản Phẩm"
        open={detailModalOpen}
        onCancel={() => {
          setDetailModalOpen(false);
          setEditingProduct(null);
        }}
        width={700}
        footer={[
          <Button key="close" onClick={() => {
            setDetailModalOpen(false);
            setEditingProduct(null);
          }}>
            Đóng
          </Button>,
        ]}
      >
        <Spin spinning={loading}>
          <div className="space-y-4">
            {/* Upload button */}
            <div className="mb-4">
              <Upload
                maxCount={1}
                beforeUpload={(file) => {
                  handleImageUpload(file);
                  return false;
                }}
                accept="image/*"
              >
                <Button type="primary" icon={<PlusOutlined />} loading={uploadLoading}>
                  Thêm Ảnh
                </Button>
              </Upload>
            </div>

            {sellerProductDetail?.images && sellerProductDetail.images.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {sellerProductDetail.images.map((img) => (
                  <div 
                    key={img.id} 
                    className="border rounded-lg overflow-hidden bg-gray-100"
                    style={{
                      width: '200px',
                      height: '200px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Image
                      src={img.imageUrl}
                      alt={`Product image ${img.displayOrder}`}
                      preview
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain'
                      }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">
                Chưa có ảnh nào
              </div>
            )}
          </div>
        </Spin>
      </Modal>
    </div>
  );
};

export default SellerProductPage;
