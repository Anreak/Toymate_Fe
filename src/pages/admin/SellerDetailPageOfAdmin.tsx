import React, { useEffect } from 'react';
import { Card, Descriptions, Button, Row, Col, Image, Modal, Spin, Divider } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { useVerifySeller } from '../../hooks/useVerifySeller.ts';

const SellerDetailPageOfAdmin: React.FC = () => {
    const { id: sellerId } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { sellerDetail, frontUrl, backUrl, loading, getSellerDetail, getSellerVerificationRequest, updateSellerVerificationRequest } = useVerifySeller();

    useEffect(() => {
        if (sellerId) {
            loadSellerData();
        }
    }, [sellerId]);

    const loadSellerData = async () => {
        if (!sellerId) return;

        await getSellerDetail(sellerId);

        await getSellerVerificationRequest(sellerId);
    };

    const handleApprove = () => {
        Modal.confirm({
            title: 'Xác minh Seller',
            content: 'Bạn chắc chắn muốn xác minh seller này?',
            okText: 'Xác minh',
            cancelText: 'Hủy',
            onOk: async () => {
                if (sellerId) {
                    const success = await updateSellerVerificationRequest(sellerId, 2);
                    if (success === true) {
                        setTimeout(() => navigate('/admin/sellers'), 1500);
                    }
                }
            },
        });
    };

    const handleReject = () => {
        Modal.confirm({
            title: 'Từ chối Seller',
            content: 'Bạn chắc chắn muốn từ chối seller này?',
            okText: 'Từ chối',
            cancelText: 'Hủy',
            okButtonProps: { danger: true },
            onOk: async () => {
                if (sellerId) {
                    const success = await updateSellerVerificationRequest(sellerId, 0);
                    if (success === true) {
                        setTimeout(() => navigate('/admin/sellers'), 1500);
                    }
                }
            },
        });
    };

    return (
        <div className="p-6">
            <Row gutter={[16, 16]}>
                <Col xs={24}>
                    <Card
                        title={
                            <div className="flex items-center gap-3">
                                <Button
                                    icon={<ArrowLeftOutlined />}
                                    onClick={() => navigate('/admin/sellers')}
                                    size="small"
                                >
                                    Quay lại
                                </Button>
                                <span className="text-lg font-semibold">Chi tiết Seller</span>
                            </div>
                        }
                        loading={loading}
                    >
                        <Spin spinning={loading}>
                            {sellerDetail && (
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-lg font-semibold mb-4">Thông tin Shop</h3>
                                        <Descriptions bordered column={2} size="small">
                                            <Descriptions.Item label="ID">
                                                <span className="font-mono text-xs">{sellerDetail.id}</span>
                                            </Descriptions.Item>
                                            <Descriptions.Item label="User ID">
                                                <span className="font-mono text-xs">{sellerDetail.userId}</span>
                                            </Descriptions.Item>
                                            <Descriptions.Item label="Tên Shop">
                                                <strong>{sellerDetail.shopName}</strong>
                                            </Descriptions.Item>
                                            <Descriptions.Item label="Email nhận đơn">
                                                {sellerDetail.receiptEmail}
                                            </Descriptions.Item>
                                            <Descriptions.Item label="Mô tả" span={2}>
                                                <span className="text-gray-600">{sellerDetail.description}</span>
                                            </Descriptions.Item>
                                        </Descriptions>
                                    </div>

                                    <Divider />


                                    <div>
                                        <h3 className="text-lg font-semibold mb-4">Thông tin Ngân hàng</h3>
                                        <Descriptions bordered column={2} size="small">
                                            <Descriptions.Item label="Mã Ngân Hàng">
                                                {sellerDetail.bankCode}
                                            </Descriptions.Item>
                                            <Descriptions.Item label="Số Tài Khoản">
                                                <span className="font-mono">{sellerDetail.bankAccountNumber}</span>
                                            </Descriptions.Item>
                                        </Descriptions>
                                    </div>

                                    <Divider />

                                    {sellerDetail.businessAddress && (
                                        <>
                                            <div>
                                                <h3 className="text-lg font-semibold mb-4">Địa chỉ Kinh doanh</h3>
                                                <Descriptions bordered column={2} size="small">
                                                    <Descriptions.Item label="Tỉnh/Thành phố">
                                                        {sellerDetail.businessAddress.provinceName}
                                                    </Descriptions.Item>
                                                    <Descriptions.Item label="Quận/Huyện">
                                                        {sellerDetail.businessAddress.districtName}
                                                    </Descriptions.Item>
                                                    <Descriptions.Item label="Phường/Xã">
                                                        {sellerDetail.businessAddress.wardName}
                                                    </Descriptions.Item>
                                                    <Descriptions.Item label="Địa chỉ chi tiết" span={2}>
                                                        {sellerDetail.businessAddress.addressLine}
                                                    </Descriptions.Item>
                                                    <Descriptions.Item label="Người nhận">
                                                        {sellerDetail.businessAddress.recipientName}
                                                    </Descriptions.Item>
                                                    <Descriptions.Item label="Số điện thoại">
                                                        {sellerDetail.businessAddress.recipientPhoneNumber}
                                                    </Descriptions.Item>
                                                </Descriptions>
                                            </div>

                                            <Divider />
                                        </>
                                    )}

                                    {sellerDetail?.isVerified !== 2 && (
                                        <div>
                                            <h3 className="text-lg font-semibold mb-4">Ảnh Căn Cước Công Dân</h3>
                                            <Row gutter={[16, 16]}>
                                                <Col xs={24} md={12}>
                                                    <Card title="Mặt trước" size="small" bordered>
                                                        {frontUrl ? (
                                                            <Image
                                                                src={frontUrl}
                                                                alt="Mặt trước CCCD"
                                                                style={{ maxWidth: '100%', height: 'auto' }}
                                                            />
                                                        ) : (
                                                            <span className="text-gray-400">Không có ảnh</span>
                                                        )}
                                                    </Card>
                                                </Col>
                                                <Col xs={24} md={12}>
                                                    <Card title="Mặt sau" size="small" bordered>
                                                        {backUrl ? (
                                                            <Image
                                                                src={backUrl}
                                                                alt="Mặt sau CCCD"
                                                                style={{ maxWidth: '100%', height: 'auto' }}
                                                            />
                                                        ) : (
                                                            <span className="text-gray-400">Không có ảnh</span>
                                                        )}
                                                    </Card>
                                                </Col>
                                            </Row>
                                        </div>
                                    )}

                                    <Divider />

                                    {sellerDetail?.isVerified !== 2 && (
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                type="primary"
                                                danger
                                                icon={<CloseOutlined />}
                                                size="large"
                                                onClick={handleReject}
                                                loading={loading}
                                            >
                                                Từ chối
                                            </Button>
                                            <Button
                                                type="primary"
                                                icon={<CheckOutlined />}
                                                size="large"
                                                onClick={handleApprove}
                                                loading={loading}
                                            >
                                                Xác minh
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </Spin>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default SellerDetailPageOfAdmin;
