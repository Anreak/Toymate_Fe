import React, {useEffect, useState} from 'react';
import {Card, Button, Tag, Space, Modal, Form, Input, Row, Col, Descriptions} from 'antd';
import {useSeller} from '../../hooks/useSeller.ts';
import {useNavigate} from 'react-router-dom';
import {ShopOutlined} from '@ant-design/icons';
import {useDispatch} from 'react-redux';
import {logOut} from '../../store/reducers/auth.ts';

const SellerShopPage: React.FC = () => {
  const {seller, loading, getSeller, createSeller} = useSeller();
  const [openCreate, setOpenCreate] = useState(false);
  const [createForm] = Form.useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    getSeller().then();
  }, [getSeller]);

  const handleCreate = async () => {
    try {
      const values = await createForm.validateFields();
      await createSeller({
        ...values,
        createdAt: new Date(),
      });
      setOpenCreate(false);
      createForm.resetFields();
      await getSeller();
      
      setTimeout(() => {
        dispatch(logOut());
        navigate('/login');
      }, 3000);
    } catch (e) {
      // no-op
    }
  };

  // Lấy seller data trực tiếp (đã là object từ API)
  const sellerData = seller?.data;
  const isSellerExists = !!sellerData;

  // Hàm lấy thông tin status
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

  const statusInfo = sellerData?.isVerified !== undefined ? getStatusInfo(Number(sellerData.isVerified)) : null;

  return (
    <div className="p-6">
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card
            loading={loading}
            title={
              <Space>
                <ShopOutlined style={{fontSize: '24px'}} />
                <span>Cửa hàng của tôi</span>
              </Space>
            }
            extra={
              <Space>
                {!isSellerExists ? (
                  <>
                    <Tag color="red">Chưa có seller</Tag>
                    <Button type="primary" onClick={() => setOpenCreate(true)}>
                      Tạo seller
                    </Button>
                  </>
                ) : (
                  <Button type="primary" onClick={() => navigate('/seller/shop/detail')}>
                    Chi tiết
                  </Button>
                )}
              </Space>
            }
          >
            {!isSellerExists ? (
              <div className="text-center py-12">
                <ShopOutlined style={{fontSize: '64px', color: '#d9d9d9', marginBottom: '16px'}} />
                <p className="text-gray-600 text-lg">Bạn chưa tạo seller. Hãy nhấn "Tạo seller" để bắt đầu.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <Descriptions bordered column={1}>
                  <Descriptions.Item label="Seller ID">
                    {sellerData?.id || 'N/A'}
                  </Descriptions.Item>
                  <Descriptions.Item label="Tên cửa hàng">
                    <strong>{sellerData?.shopName || 'N/A'}</strong>
                  </Descriptions.Item>
                  <Descriptions.Item label="Mô tả">
                    {sellerData?.description || 'N/A'}
                  </Descriptions.Item>
                  <Descriptions.Item label="Trạng thái">
                    {statusInfo && (
                      <Tag color={statusInfo.color}>
                        {statusInfo.text}
                      </Tag>
                    )}
                  </Descriptions.Item>
                </Descriptions>
              </div>
            )}
          </Card>
        </Col>
      </Row>

      {/* Modal tạo seller */}
      <Modal
        open={openCreate}
        title="Tạo Seller"
        onOk={handleCreate}
        onCancel={() => setOpenCreate(false)}
        okText="Tạo"
        cancelText="Hủy"
        width={600}
      >
        <Form layout="vertical" form={createForm}>
          <Form.Item 
            label="Tên cửa hàng" 
            name="shopName" 
            rules={[{required: true, message: 'Vui lòng nhập tên cửa hàng'}]}
          > 
            <Input placeholder="Ví dụ: ToyMate Official" size="large" />
          </Form.Item>
          <Form.Item 
            label="Mô tả" 
            name="description" 
            rules={[{required: true, message: 'Vui lòng nhập mô tả'}]}
          > 
            <Input.TextArea rows={4} placeholder="Mô tả ngắn về cửa hàng của bạn" />
          </Form.Item>
          <Form.Item 
            label="Email nhận đơn" 
            name="receiptEmail" 
            rules={[
              {required: true, message: 'Vui lòng nhập email'},
              {type: 'email', message: 'Email không hợp lệ'}
            ]}
          > 
            <Input placeholder="email@domain.com" size="large" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default SellerShopPage;

