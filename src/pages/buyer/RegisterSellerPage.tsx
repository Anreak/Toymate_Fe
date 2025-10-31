import React from 'react';
import { Card, Form, Input, Button, Row, Col } from 'antd';
import { useSeller } from '../../hooks/useSeller.ts';
import { useNavigate } from 'react-router-dom';
import { ShopOutlined } from '@ant-design/icons';

const RegisterSellerPage: React.FC = () => {
  const { userCreateSeller } = useSeller();
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const handleSubmit = async (values: { shopName: string; description: string; receiptEmail: string }) => {
    const result = await userCreateSeller({
      ...values,
      createdAt: new Date().toISOString(),
    });
    if (result) {
      // Đợi một chút để Redux cập nhật token và role trước khi navigate
      setTimeout(() => {
        navigate('/seller/shop');
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <Row justify="center">
        <Col xs={24} sm={20} md={16} lg={12} xl={10}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <ShopOutlined style={{ fontSize: '24px' }} />
                <span>Đăng ký trở thành Seller</span>
              </div>
            }
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              className="space-y-4"
            >
              <Form.Item
                label="Tên cửa hàng"
                name="shopName"
                rules={[{ required: true, message: 'Vui lòng nhập tên cửa hàng' }]}
              >
                <Input placeholder="Ví dụ: ToyMate Official" size="large" />
              </Form.Item>

              <Form.Item
                label="Mô tả"
                name="description"
                rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
              >
                <Input.TextArea
                  rows={4}
                  placeholder="Mô tả ngắn về cửa hàng của bạn"
                />
              </Form.Item>

              <Form.Item
                label="Email nhận đơn"
                name="receiptEmail"
                rules={[
                  { required: true, message: 'Vui lòng nhập email' },
                  { type: 'email', message: 'Email không hợp lệ' }
                ]}
              >
                <Input placeholder="email@domain.com" size="large" />
              </Form.Item>

              <Form.Item className="mb-0">
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  className="w-full"
                >
                  Đăng ký Seller
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default RegisterSellerPage;

