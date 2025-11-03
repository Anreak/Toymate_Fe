import React, { useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Row, Col, Modal, Form, Input, InputNumber, Switch, Popconfirm, Select, Image, Spin, Upload, message, Rate, Avatar, List, Divider, Empty, Tooltip } from 'antd';
import type { UploadFile } from 'antd/es/upload/interface';
import { useStaff } from '../../hooks/useStaff.ts';
import { useCategory } from '../../hooks/useCategory.ts';
import { useFile } from '../../hooks/useFile.ts';
import { useReview } from '../../hooks/useReview.ts';
import { EditOutlined, DeleteOutlined, PlusOutlined, CameraOutlined, StarOutlined } from '@ant-design/icons';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import type { ISellerProductSummary } from '../../types/product.type.ts';

const SellerProductPage: React.FC = () => {
  const { sellerProducts, loading, sellerProductDetail, getSellerProducts, getSellerProductDetail, updateProduct, deleteProduct, createProduct } = useStaff();
  const { listCategories, getListCategories } = useCategory();
  const { uploadProductImage, deleteProductImage } = useFile();
  const { reviews, isLoading: reviewsLoading, getReviewsByProductId } = useReview();

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ISellerProductSummary | null>(null);
  const [createForm] = Form.useForm();
  const [editForm] = Form.useForm();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [createFileList, setCreateFileList] = useState<UploadFile[]>([]);
  const [createModalLoading, setCreateModalLoading] = useState(false);

  useEffect(() => {
    getListCategories();
    getSellerProducts();
  }, [getListCategories, getSellerProducts]);

  const handleCreateProduct = () => {
    createForm.resetFields();
    setCreateFileList([]);
    setCreateModalOpen(true);
  };

  const handleSaveCreate = async () => {
    setCreateModalLoading(true);
    try {
      const values = await createForm.validateFields();
      let productId = null;
      try {
        productId = await createProduct({
          categoryId: values.categoryId,
          name: values.name,
          description: values.description || '',
          price: values.price,
          weight: values.weight || 0,
          quantity: values.quantity || 0,
          isAvailable: values.isAvailable ?? true,
        });
      } catch {
        message.error('Tạo sản phẩm thất bại, vui lòng thử lại.');
        setCreateModalLoading(false);
        return;
      }
      // Images upload (if productId exists and have image)
      if (productId && createFileList.length > 0) {
        try {
          for (const file of createFileList) {
            if (file.originFileObj) {
              await uploadProductImage(file.originFileObj as File, String(productId));
            }
          }
        } catch {
          message.error('Upload ảnh thất bại, sản phẩm đã tạo thành công. Bạn có thể thêm ảnh sau!');
          setCreateModalLoading(false);
          // Do NOT close modal so user can retry upload if needed
          return;
        }
      }
      // Both create and upload OK
      message.success('Tạo sản phẩm và upload ảnh thành công!');
      setCreateModalOpen(false);
      createForm.resetFields();
      setCreateFileList([]);
      await getSellerProducts();
    } catch (error) {
      // validation error etc.
      console.error('Form validation failed:', error);
    } finally {
      setCreateModalLoading(false);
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
      quantity: record.quantity,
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
    } catch {
      message.error('Cập nhật sản phẩm thất bại');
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
    } catch {
      message.error('Upload ảnh thất bại!');
    } finally {
      setUploadLoading(false);
    }
  };

  const handleDeleteImage = async (imageId: number) => {
    if (!editingProduct) return;
    try {
      await deleteProductImage(imageId);
      message.success('Đã xóa ảnh');
      await getSellerProductDetail(String(editingProduct.id));
    } catch {
      message.error('Xóa ảnh thất bại');
    }
  };

  // View reviews
  const handleViewReviews = async (productId: number) => {
    await getReviewsByProductId(productId);
    setReviewModalOpen(true);
  };

  // Table columns
  const columns: ColumnsType<ISellerProductSummary> = [
    {
      title: 'Tên Sản Phẩm',
      dataIndex: 'name',
      key: 'name',
      width: 220,
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: 'Danh Mục',
      dataIndex: 'categoryName',
      key: 'categoryName',
      width: 130,
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      width: 130,
      render: (price) => <span className="text-green-600 font-semibold">{price.toLocaleString()} đ</span>,
    },
    {
      title: 'Số Lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 90,
      align: 'center',
    },
    {
      title: 'Đã Bán',
      dataIndex: 'soldItem',
      key: 'soldItem',
      width: 85,
      align: 'center',
    },
    {
      title: 'Trạng Thái',
      dataIndex: 'isAvailable',
      key: 'isAvailable',
      width: 110,
      align: 'center',
      render: (isAvailable: boolean) => (
        <Tag color={isAvailable ? 'success' : 'error'}>
          {isAvailable ? 'Còn bán' : 'Ngưng bán'}
        </Tag>
      ),
    },
    {
      title: 'Thao Tác',
      key: 'action',
      width: 195,
      align: 'center',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Quản lý ảnh">
            <Button
              type="default"
              size="small"
              icon={<CameraOutlined />}
              onClick={() => handleViewDetail(record)}
            />
          </Tooltip>
          <Tooltip title="Xem đánh giá">
            <Button
              type="default"
              size="small"
              icon={<StarOutlined style={{ color: '#faad14' }} />}
              onClick={() => handleViewReviews(record.id)}
            />
          </Tooltip>
          <Tooltip title="Chỉnh sửa">
            <Button
              type="primary"
              size="small"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
            >
              Sửa
            </Button>
          </Tooltip>
          <Popconfirm
            title="Ngừng bán sản phẩm"
            description="Bạn chắc chắn muốn ngừng bán sản phẩm này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xác nhận"
            cancelText="Hủy"
            placement="topRight"
          >
            <Tooltip title="Ngừng bán">
              <Button
                type="primary"
                danger
                size="small"
                icon={<DeleteOutlined />}
              />
            </Tooltip>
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
                key: product.id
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
          setCreateFileList([]);
        }}
        width={600}
        okText="Tạo"
        cancelText="Hủy"
        confirmLoading={createModalLoading}
      >
        <Spin spinning={createModalLoading} tip="Đang xử lý...">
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
                <Form.Item
                  label="Số Lượng"
                  name="quantity"
                  rules={[{ required: true, message: 'Vui lòng nhập số lượng' }]}
                >
                  <InputNumber min={0} className="w-full" placeholder="0" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Cân Nặng (kg)"
                  name="weight"
                  rules={[{ required: true, message: 'Vui lòng nhập cân nặng' }]}
                >
                  <InputNumber min={0} step={0.1} className="w-full" placeholder="0" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="Còn Bán" name="isAvailable" valuePropName="checked" initialValue={true}>
                  <Switch />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item label="Ảnh sản phẩm">
              <Upload
                multiple
                listType="picture"
                fileList={createFileList}
                accept="image/*"
                beforeUpload={() => false}
                onChange={({ fileList }) => setCreateFileList(fileList)}
                onRemove={(file) => {
                  setCreateFileList((prev) => prev.filter((f) => f.uid !== file.uid));
                  return true;
                }}
              >
                <Button type="dashed" icon={<PlusOutlined />}>Chọn ảnh</Button>
              </Upload>
            </Form.Item>
          </Form>
        </Spin>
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
              <Form.Item
                label="Số Lượng"
                name="quantity"
                rules={[{ required: true, message: 'Vui lòng nhập số lượng' }]}
              >
                <InputNumber min={0} className="w-full" placeholder="0" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item
                label="Cân Nặng (kg)"
                name="weight"
                rules={[{ required: true, message: 'Vui lòng nhập cân nặng' }]}
              >
                <InputNumber min={0} step={0.1} className="w-full" placeholder="0" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Còn Bán" name="isAvailable" valuePropName="checked">
                <Switch />
              </Form.Item>
            </Col>
          </Row>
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
                    className="relative border rounded-lg overflow-hidden bg-gray-100"
                    style={{
                      width: '200px',
                      height: '200px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Button
                      size="small"
                      danger
                      className="!absolute top-2 right-2 z-10"
                      icon={<DeleteOutlined />}
                      onClick={() => handleDeleteImage(img.id)}
                    />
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

      {/* Reviews Modal */}
      <Modal
        title={
          <div className="flex items-center gap-2">
            <StarOutlined className="text-yellow-500" />
            <span>Đánh Giá Sản Phẩm</span>
          </div>
        }
        open={reviewModalOpen}
        onCancel={() => setReviewModalOpen(false)}
        width={800}
        footer={[
          <Button key="close" onClick={() => setReviewModalOpen(false)}>
            Đóng
          </Button>,
        ]}
      >
        <Spin spinning={reviewsLoading}>
          <div className="mt-4">
            {reviews && reviews.length > 0 ? (
              <>
                <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold">
                    Tổng số đánh giá: <span className="text-blue-600">{reviews.length}</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    Đánh giá trung bình: {' '}
                    <Rate
                      disabled
                      allowHalf
                      value={reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length}
                    />
                    <span className="ml-2 font-semibold">
                      {(reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1)} / 5
                    </span>
                  </div>
                </div>
                <Divider />
                <List
                  itemLayout="vertical"
                  dataSource={reviews}
                  renderItem={(review) => (
                    <List.Item key={review.id}>
                      <List.Item.Meta
                        avatar={
                          <Avatar
                            src={review.avatarUrl}
                            size={48}
                          >
                            {review.userName?.charAt(0).toUpperCase() || 'U'}
                          </Avatar>
                        }
                        title={
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{review.userName || `${review.userId}`}</span>
                            <Rate disabled value={review.rating} className="text-sm" />
                          </div>
                        }
                        description={
                          <span className="text-gray-500 text-xs">
                            {new Date(review.createdAt).toLocaleDateString('vi-VN', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        }
                      />
                      <div className="mt-2 text-gray-700 ml-16">
                        {review.comment}
                      </div>
                    </List.Item>
                  )}
                />
              </>
            ) : (
              <Empty
                description="Chưa có đánh giá nào cho sản phẩm này"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              />
            )}
          </div>
        </Spin>
      </Modal>
    </div>
  );
};

export default SellerProductPage;
