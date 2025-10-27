import React, {useEffect, useState} from 'react';
import {Card, Button, Form, Input, Row, Col, Tabs, Upload, message, Divider, Select, Switch} from 'antd';
import {useSeller} from '../../hooks/useSeller.ts';
import {useFile} from '../../hooks/useFile.ts';
import {useAddress} from '../../hooks/useAddress.ts';
import {useSelector} from 'react-redux';
import {getUserId} from '../../store/reducers/auth.ts';
import {useNavigate} from 'react-router-dom';
import {ArrowLeftOutlined, ShopOutlined, BankOutlined, IdcardOutlined, UploadOutlined, SendOutlined} from '@ant-design/icons';
import type {UploadFile} from 'antd';

const SellerShopDetailPage: React.FC = () => {
  const {seller, getSeller, updateSellerShop, updateSellerInfo, updateShopAddress, sendVerificationRequest, createShopAdress} = useSeller();
  const {uploadFrontVerificationRequestFile, uploadBackVerificationRequestFile, isUploading} = useFile();
  const {address, getProvinces, getDistricts, getWards} = useAddress();
  const [shopForm] = Form.useForm();
  const [infoForm] = Form.useForm();
  const [addressForm] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [backFileList, setBackFileList] = useState<UploadFile[]>([]);
  const [selectedProvince, setSelectedProvince] = useState<number | undefined>(undefined);
  const [selectedDistrict, setSelectedDistrict] = useState<number | undefined>(undefined);
  const navigate = useNavigate();
  const userId = useSelector(getUserId);

  useEffect(() => {
    getSeller().then();
  }, [getSeller]);

  // Load provinces for address selects
  useEffect(() => {
    getProvinces().then();
  }, [getProvinces]);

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

  // Pre-fill info form với dữ liệu hiện tại từ seller
  useEffect(() => {
    if (seller?.data) {
      infoForm.setFieldsValue({
        bankCode: seller.data.bankCode,
        bankAccountNumber: seller.data.bankAccountNumber,
        citizenIdNumber: seller.data.citizenIdNumber,
      });
    }
  }, [seller, infoForm]);

  // Pre-fill address form với businessAddress
  useEffect(() => {
    if (seller?.data?.businessAddress) {
      const businessAddress = seller.data.businessAddress;
      addressForm.setFieldsValue({
        provinceId: businessAddress.provinceId,
        districtId: businessAddress.districtId,
        wardId: businessAddress.wardId,
        addressLine: businessAddress.addressLine,
        recipientName: businessAddress.recipientName,
        recipientPhoneNumber: businessAddress.recipientPhoneNumber,
        isDefault: businessAddress.isDefault,
      });
      
      // Set selected values for cascading selects
      setSelectedProvince(businessAddress.provinceId);
      setSelectedDistrict(businessAddress.districtId);
      
      // Load districts and wards if needed
      if (businessAddress.provinceId) {
        getDistricts(businessAddress.provinceId).then();
      }
      if (businessAddress.districtId) {
        getWards(businessAddress.districtId).then();
      }
    }
  }, [seller, addressForm, getDistricts, getWards]);

  const handleUpdateShop = async () => {
    try {
      const values = await shopForm.validateFields();
      await updateSellerShop(values);
      await getSeller();
    } catch (e) {
    }
  };

  const handleUpdateInfo = async () => {
    try {
      const values = await infoForm.validateFields();
      await updateSellerInfo(values);
      await getSeller();
      infoForm.setFieldsValue({ password: '' });
    } catch (e) {
    }
  };

  const handleUpdateShopAddress = async () => {
    try {
      const values = await addressForm.validateFields();
      const payload = {
        userId: String(userId),
        ...values,
      };

      if (seller?.data?.businessAddress) {
        await updateShopAddress(payload);
      } else {
        await createShopAdress(payload);
      }
      
      await getSeller();
    } catch (e) {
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

  const baseTabItems = [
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
          <ShopOutlined />
          <span className="ml-2">Địa chỉ Shop</span>
        </span>
      ),
      children: (
        <div className="space-y-6">      
          <Card title="Cập nhật địa chỉ Shop" variant="borderless">
            <Form layout="vertical" form={addressForm}>
            <Row gutter={16}>
              <Col xs={24} md={8}>
                <Form.Item label="Tỉnh/Thành phố" name="provinceId" rules={[{required: true, message: 'Vui lòng chọn tỉnh/thành phố'}]}>
                  <Select
                    placeholder="Chọn tỉnh/thành phố"
                    options={address.provinces.map(p => ({value: p.id, label: p.name}))}
                    value={selectedProvince}
                    onChange={(value: number) => {
                      setSelectedProvince(value);
                      setSelectedDistrict(undefined);
                      addressForm.setFieldsValue({districtId: undefined, wardId: undefined});
                      getDistricts(value).then();
                    }}
                    showSearch
                    optionFilterProp="label"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={8}>
                <Form.Item label="Quận/Huyện" name="districtId" rules={[{required: true, message: 'Vui lòng chọn quận/huyện'}]}>
                  <Select
                    placeholder="Chọn quận/huyện"
                    options={address.districts.map(d => ({value: d.id, label: d.name}))}
                    value={selectedDistrict}
                    onChange={(value: number) => {
                      setSelectedDistrict(value);
                      addressForm.setFieldsValue({wardId: undefined});
                      getWards(value).then();
                    }}
                    disabled={!selectedProvince}
                    showSearch
                    optionFilterProp="label"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={8}>
                <Form.Item label="Phường/Xã" name="wardId" rules={[{required: true, message: 'Vui lòng chọn phường/xã'}]}>
                  <Select
                    placeholder="Chọn phường/xã"
                    options={address.wards.map(w => ({value: w.id, label: w.name}))}
                    disabled={!selectedDistrict}
                    showSearch
                    optionFilterProp="label"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="Địa chỉ chi tiết" name="addressLine" rules={[{required: true, message: 'Vui lòng nhập địa chỉ chi tiết'}]}>
                  <Input placeholder="Số nhà, đường, thôn/xóm..." size="large" />
                </Form.Item>
              </Col>
              <Col xs={24} md={6}>
                <Form.Item label="Người nhận" name="recipientName" rules={[{required: true, message: 'Vui lòng nhập người nhận'}]}>
                  <Input placeholder="Họ và tên" size="large" />
                </Form.Item>
              </Col>
              <Col xs={24} md={6}>
                <Form.Item label="SĐT nhận" name="recipientPhoneNumber" rules={[{required: true, message: 'Vui lòng nhập số điện thoại'}]}>
                  <Input placeholder="09xxxxxxxx" size="large" />
                </Form.Item>
              </Col>
              <Col xs={24}>
                <Form.Item label="Đặt làm địa chỉ mặc định" name="isDefault" valuePropName="checked">
                  <Switch />
                </Form.Item>
              </Col>
            </Row>
            <Divider />
            <div className="flex justify-end">
              <Button type="primary" size="large" onClick={handleUpdateShopAddress}>
                Cập nhật địa chỉ Shop
              </Button>
            </div>
          </Form>
        </Card>
        </div>
      ),
    },
  ];

  // Tab "Căn cước công dân" - chỉ hiển thị khi seller chưa xác minh (isVerified === 0)
  const citizenIdTab = {
    key: '4',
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
  };

  // Tab "Gửi yêu cầu xác thực" - chỉ hiển thị khi seller chưa xác minh (isVerified === 0)
  const verificationTab = {
    key: '5',
    label: (
      <span>
        <SendOutlined />
        <span className="ml-2">Gửi yêu cầu xác thực</span>
      </span>
    ),
    children: (
      <div className="text-center py-8">
        <Button 
          type="primary" 
          size="large"
          icon={<SendOutlined />}
          onClick={sendVerificationRequest}
        >
          Gửi yêu cầu xác thực
        </Button>
      </div>
    ),
  };

  // Chỉ hiển thị tab CCCD và tab "Gửi yêu cầu xác thực" khi seller chưa xác minh (isVerified === 0)
  const tabItems = seller?.data?.isVerified === 0 
    ? [...baseTabItems, citizenIdTab, verificationTab] 
    : baseTabItems;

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
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default SellerShopDetailPage;

