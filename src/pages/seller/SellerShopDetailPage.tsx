import React, {useEffect, useState} from 'react';
import {Card, Button, Form, Input, Row, Col, Tabs, Upload, message, Divider} from 'antd';
import {useSeller} from '../../hooks/useSeller.ts';
import {useFile} from '../../hooks/useFile.ts';
import {useNavigate} from 'react-router-dom';
import {ArrowLeftOutlined, ShopOutlined, BankOutlined, IdcardOutlined, UploadOutlined} from '@ant-design/icons';
import type {UploadFile} from 'antd';

const SellerShopDetailPage: React.FC = () => {
  const {seller, getSeller, updateSellerShop, updateSellerInfo, sendVerificationRequest} = useSeller();
  const {uploadFrontVerificationRequestFile, uploadBackVerificationRequestFile, isUploading} = useFile();
  const [shopForm] = Form.useForm();
  const [infoForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [backFileList, setBackFileList] = useState<UploadFile[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    getSeller().then();
  }, [getSeller]);

  // Pre-fill form với dữ liệu hiện tại từ seller
  useEffect(() => {
    if (seller?.data) {
      shopForm.setFieldsValue({
        shopName: seller.data.shopName,
        description: seller.data.description,
        receiptEmail: seller.data.receiptEmail,
      });
    }
  }, [seller, shopForm]);

  const handleUpdateShop = async () => {
    try {
      const values = await shopForm.validateFields();
      await updateSellerShop(values);
      await getSeller();
    } catch (e) {
      // no-op
    }
  };

  const handleUpdateInfo = async () => {
    try {
      const values = await infoForm.validateFields();
      await updateSellerInfo(values);
      infoForm.resetFields();
    } catch (e) {
      // no-op
    }
  };

  const handleFrontUpload = async () => {
    if (fileList.length === 0) {
      message.error('Vui lòng chọn file để upload');
      return;
    }

    const file = fileList[0].originFileObj;
    if (file) {
      try {
        await uploadFrontVerificationRequestFile(file);
        setFileList([]);
        message.success('Upload file thành công!');
        // Reload seller data sau khi upload
        await getSeller();
      } catch (e) {
        // Error đã được xử lý trong useFile
      }
    }
  };

  const handleBackUpload = async () => {
    if (backFileList.length === 0) {
      message.error('Vui lòng chọn file để upload');
      return;
    }

    const file = backFileList[0].originFileObj;
    if (file) {
      try {
        await uploadBackVerificationRequestFile(file);
        setBackFileList([]);
        message.success('Upload mặt sau CCCD thành công!');
        // Reload seller data sau khi upload
        await getSeller();
      } catch (e) {
        // Error đã được xử lý trong useFile
      }
    }
  };

  const tabItems = [
    {
      key: '1',
      label: (
        <span>
          <ShopOutlined />
          <span className="ml-2">Thông tin Shop</span>
        </span>
      ),
      children: (
        <Card title="Cập nhật thông tin Shop" variant="borderless">
          <Form layout="vertical" form={shopForm}>
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item 
                  label="Tên cửa hàng" 
                  name="shopName" 
                  rules={[{required: true, message: 'Vui lòng nhập tên cửa hàng'}]}
                >
                  <Input placeholder="Tên cửa hàng" size="large" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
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
              </Col>
              <Col xs={24}>
                <Form.Item 
                  label="Mô tả" 
                  name="description" 
                  rules={[{required: true, message: 'Vui lòng nhập mô tả'}]}
                >
                  <Input.TextArea rows={4} placeholder="Mô tả về cửa hàng" />
                </Form.Item>
              </Col>
            </Row>
            <Divider />
            <div className="flex justify-end">
              <Button type="primary" size="large" onClick={handleUpdateShop}>
                Cập nhật thông tin Shop
              </Button>
            </div>
          </Form>
        </Card>
      ),
    },
    {
      key: '2',
      label: (
        <span>
          <BankOutlined />
          <span className="ml-2">Thông tin Chi tiết</span>
        </span>
      ),
      children: (
        <Card title="Cập nhật thông tin Chi tiết" variant="borderless">
          <Form layout="vertical" form={infoForm}>
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item 
                  label="Mã ngân hàng" 
                  name="bankCode"
                  rules={[{required: true, message: 'Vui lòng nhập mã ngân hàng'}]}
                >
                  <Input placeholder="VCB, ACB, Vietcombank, ..." size="large" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item 
                  label="Số tài khoản" 
                  name="bankAccountNumber"
                  rules={[{required: true, message: 'Vui lòng nhập số tài khoản'}]}
                >
                  <Input placeholder="0123456789" size="large" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item 
                  label="Số CCCD" 
                  name="citizenIdNumber"
                  rules={[{required: true, message: 'Vui lòng nhập số CCCD'}]}
                >
                  <Input placeholder="012345678901" size="large" maxLength={12} />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item 
                  label="Mật khẩu xác nhận" 
                  name="password"
                  rules={[{required: true, message: 'Vui lòng nhập mật khẩu'}]}
                >
                  <Input.Password placeholder="Nhập mật khẩu để xác nhận" size="large" />
                </Form.Item>
              </Col>
            </Row>
            <Divider />
            <div className="flex justify-end">
              <Button type="primary" size="large" onClick={handleUpdateInfo}>
                Cập nhật thông tin Chi tiết
              </Button>
            </div>
          </Form>
        </Card>
      ),
    },
    {
      key: '3',
      label: (
        <span>
          <IdcardOutlined />
          <span className="ml-2">Căn cước công dân</span>
        </span>
      ),
      children: (
        <div className="space-y-6">
          {/* Upload mặt trước CCCD */}
          <Card title="Upload Mặt trước CCCD" variant="borderless">
            <div className="space-y-4">
              <p className="text-gray-600">
                Vui lòng upload mặt trước căn cước công dân của bạn để xác minh danh tính. 
                Chấp nhận các định dạng: JPG, PNG
              </p>
              <Upload
                fileList={fileList}
                onChange={({fileList}) => setFileList(fileList)}
                beforeUpload={() => false}
                maxCount={1}
                accept="image/*"
                listType="picture-card"
              >
                <div className="flex flex-col items-center">
                  <UploadOutlined style={{fontSize: '32px'}} />
                  <div className="mt-2">Chọn file mặt trước</div>
                </div>
              </Upload>
              <div className="flex justify-end">
                <Button 
                  type="primary" 
                  size="large" 
                  icon={<UploadOutlined />}
                  onClick={handleFrontUpload}
                  disabled={fileList.length === 0}
                  loading={isUploading}
                >
                  {isUploading ? 'Đang upload...' : 'Upload Mặt trước'}
                </Button>
              </div>
            </div>
          </Card>

          {/* Upload mặt sau CCCD */}
          <Card title="Upload Mặt sau CCCD" variant="borderless">
            <div className="space-y-4">
              <p className="text-gray-600">
                Vui lòng upload mặt sau căn cước công dân của bạn để hoàn tất xác minh danh tính. 
                Chấp nhận các định dạng: JPG, PNG
              </p>
              <Upload
                fileList={backFileList}
                onChange={({fileList}) => setBackFileList(fileList)}
                beforeUpload={() => false}
                maxCount={1}
                accept="image/*"
                listType="picture-card"
              >
                <div className="flex flex-col items-center">
                  <UploadOutlined style={{fontSize: '32px'}} />
                  <div className="mt-2">Chọn file mặt sau</div>
                </div>
              </Upload>
              <div className="flex justify-end">
                <Button 
                  type="primary" 
                  size="large" 
                  icon={<UploadOutlined />}
                  onClick={handleBackUpload}
                  disabled={backFileList.length === 0}
                  loading={isUploading}
                >
                  {isUploading ? 'Đang upload...' : 'Upload Mặt sau'}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card
            title={
              <div className="flex items-center gap-3">
                <Button 
                  icon={<ArrowLeftOutlined />} 
                  onClick={() => navigate('/seller/shop')}
                >
                  Quay lại
                </Button>
                <span className="text-lg font-semibold">Chi tiết Seller</span>
              </div>
            }
          >
            <Tabs defaultActiveKey="1" items={tabItems} size="large" />
            
            {/* Nút gửi yêu cầu xác thực */}
            <Divider />
            <div className="text-center py-6">
              <Button 
                type="primary" 
                size="large"
                onClick={sendVerificationRequest}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Gửi yêu cầu xác thực
              </Button>
              <p className="text-gray-500 mt-2 text-sm">
                Sau khi điền đầy đủ thông tin và upload CCCD, nhấn nút này để gửi yêu cầu xác thực
              </p>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default SellerShopDetailPage;

