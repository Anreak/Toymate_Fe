import React, {useState} from 'react';
import {Avatar, Button, Divider, Form, Input, List, Pagination, Rate, Typography} from 'antd';
import {useSelector} from 'react-redux';
import {getUserId} from '../../../store/reducers/auth';
import {useReview} from '../../../hooks/useReview';
import type {ICreateReviewRequest, IReviewResponse} from '../../../types/review.type';
import dayjs from "dayjs";

const {Text, Paragraph} = Typography;

interface ProductReviewsProps {
    productId: number;
    reviews: IReviewResponse[];
    isLoading: boolean;
    onReviewDone: () => void;
}

const ProductReviews: React.FC<ProductReviewsProps> = ({productId, reviews, isLoading, onReviewDone}) => {
    const [form] = Form.useForm();
    const {createReview} = useReview();
    const currentUserId = useSelector(getUserId);

    const [currentPage, setCurrentPage] = useState<number>(1);
    const pageSize = 5;
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedReviews = reviews.slice(startIndex, endIndex);

    const handleFinish = async (values: { rating: number; comment: string }) => {
        if (!currentUserId) return;

        const payload: ICreateReviewRequest = {
            productId,
            userId: currentUserId,
            ...values,
        };
        const success = await createReview(payload);
        onReviewDone();
        if (success) {
            form.resetFields();
            setCurrentPage(1);
        }
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    return (
        <div className="mt-16 border-t pt-10">
            <h2 className="text-2xl font-semibold mb-6">Đánh giá sản phẩm ({reviews.length})</h2>

            <List
                className="review-list"
                itemLayout="horizontal"
                dataSource={paginatedReviews}
                loading={isLoading}
                renderItem={item => (
                    <li className="flex gap-4 py-4 border-b last:border-b-0">
                        <Avatar
                            src={item.avatarUrl || `https://api.dicebear.com/7.x/miniavs/svg?seed=${item.userId}`}
                            alt={item.userName}
                            size={40}
                        />
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <Text strong>{item.userName || `User ${item.userId.substring(0, 8)}`}</Text>
                                <Text type="secondary" className="text-xs">
                                    {dayjs(item.createdAt).format('DD/MM/YYYY HH:mm')}
                                </Text>
                            </div>
                            <Rate disabled value={item.rating} className="!text-sm my-1"/>
                            <Paragraph className="!mb-0">{item.comment}</Paragraph>
                        </div>
                    </li>
                )}
            />

            {reviews.length > pageSize && (
                <div className="mt-4 flex justify-center">
                    <Pagination
                        current={currentPage}
                        pageSize={pageSize}
                        total={reviews.length}
                        onChange={handlePageChange}
                        showSizeChanger={false}
                    />
                </div>
            )}

            <Divider/>

            {/* Form gửi review */}
            <div className="mt-8">
                <h3 className="text-xl font-medium mb-4">Gửi đánh giá của bạn</h3>
                <Form form={form} onFinish={handleFinish} layout="vertical">
                    <Form.Item name="rating" label="Chất lượng sản phẩm"
                               rules={[{required: true, message: 'Vui lòng chọn số sao!'}]}>
                        <Rate/>
                    </Form.Item>
                    <Form.Item name="comment" label="Nhận xét của bạn"
                               rules={[{required: true, message: 'Vui lòng viết nhận xét!'}]}>
                        <Input.TextArea rows={4} placeholder="Sản phẩm rất tốt..."/>
                    </Form.Item>
                    <Form.Item>
                        <Button htmlType="submit" type="primary" danger>
                            Gửi đánh giá
                        </Button>
                    </Form.Item>
                </Form>
            </div>
        </div>
    );
};

export default ProductReviews;