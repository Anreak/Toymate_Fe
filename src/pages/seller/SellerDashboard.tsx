// import React from 'react';
// import {Card, Row, Col} from 'antd';
// import {
//     ShoppingOutlined,
//     DollarOutlined,
//     ShoppingCartOutlined,
//     ClockCircleOutlined
// } from '@ant-design/icons';

// const SellerDashboard: React.FC = () => {
//     return (
//         <div className="p-6">
//             <h1 className="text-2xl font-bold mb-6">Tổng Quan</h1>

//             {/* Overview Stats */}
//             <Row gutter={[16, 16]} className="mb-6">
//                 <Col xs={24} sm={12} lg={6}>
//                     <Card className="text-center hover:shadow-lg transition-shadow">
//                         <ShoppingCartOutlined style={{fontSize: '40px', color: '#52c41a'}}/>
//                         <h3 className="text-base font-semibold mt-3 text-gray-600">Tổng Đơn Hàng</h3>
//                         <p className="text-3xl font-bold text-gray-800 mt-2">0</p>
//                     </Card>
//                 </Col>
//                 <Col xs={24} sm={12} lg={6}>
//                     <Card className="text-center hover:shadow-lg transition-shadow">
//                         <ClockCircleOutlined style={{fontSize: '40px', color: '#faad14'}}/>
//                         <h3 className="text-base font-semibold mt-3 text-gray-600">Đơn Chờ Xử Lý</h3>
//                         <p className="text-3xl font-bold text-gray-800 mt-2">0</p>
//                     </Card>
//                 </Col>
//                 <Col xs={24} sm={12} lg={6}>
//                     <Card className="text-center hover:shadow-lg transition-shadow">
//                         <ShoppingOutlined style={{fontSize: '40px', color: '#1890ff'}}/>
//                         <h3 className="text-base font-semibold mt-3 text-gray-600">Sản phẩm bán chạy</h3>
//                         <p className="text-3xl font-bold text-gray-800 mt-2">0</p>
//                     </Card>
//                 </Col>
//                 <Col xs={24} sm={12} lg={6}>
//                     <Card className="text-center hover:shadow-lg transition-shadow">
//                         <DollarOutlined style={{fontSize: '40px', color: '#DB4444'}}/>
//                         <h3 className="text-base font-semibold mt-3 text-gray-600">Doanh Thu</h3>
//                         <p className="text-3xl font-bold text-gray-800 mt-2">0đ</p>
//                     </Card>
//                 </Col>
//             </Row>

//             {/* Details Section */}
//             <Row gutter={[16, 16]}>
//                 <Col xs={24} lg={12}>
//                     <Card title="Đơn Hàng Chờ Xử Lý">
//                         <div className="text-center py-12">
//                             <ClockCircleOutlined style={{fontSize: '48px', color: '#d9d9d9'}}/>
//                             <p className="text-gray-500 mt-4">Không có đơn hàng chờ xử lý</p>
//                         </div>
//                     </Card>
//                 </Col>
//                 <Col xs={24} lg={12}>
//                     <Card title="Sản Phẩm Bán Chạy">
//                         <div className="text-center py-12">
//                             <ShoppingOutlined style={{fontSize: '48px', color: '#d9d9d9'}}/>
//                             <p className="text-gray-500 mt-4">Chưa có dữ liệu sản phẩm bán chạy</p>
//                         </div>
//                     </Card>
//                 </Col>
//             </Row>
//         </div>
//     );
// };

// export default SellerDashboard;

