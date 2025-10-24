import React, {useMemo, useRef, useState} from 'react';
import {
    Avatar,
    Button,
    Divider,
    Empty,
    Form,
    Input,
    List,
    Pagination,
    Progress,
    Rate,
    Select,
    Tooltip,
    Typography,
} from 'antd';
import {useSelector} from 'react-redux';
import {getUserId} from '../../../store/reducers/auth';
import {useReview} from '../../../hooks/useReview';
import type {ICreateReviewRequest, IReviewResponse} from '../../../types/review.type';
import dayjs from 'dayjs';

const {Text, Paragraph, Title} = Typography;
const {Option} = Select;

interface ProductReviewsProps {
    productId: number;
    reviews: IReviewResponse[];
    isLoading: boolean;
    onReviewDone: () => void;
}

const ProductReviews: React.FC<ProductReviewsProps> = ({
                                                           productId,
                                                           reviews,
                                                           isLoading,
                                                           onReviewDone,
                                                       }) => {
    const [form] = Form.useForm();
    const {createReview} = useReview();
    const currentUserId = useSelector(getUserId);
    const isLoggedIn = Boolean(currentUserId);

    // --- Sorting ---
    const [sortBy, setSortBy] = useState<'newest' | 'highest' | 'lowest'>('newest');
    const sortedReviews = useMemo(() => {
        const arr = [...reviews];
        switch (sortBy) {
            case 'highest':
                return arr.sort((a, b) => b.rating - a.rating || dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf());
            case 'lowest':
                return arr.sort((a, b) => a.rating - b.rating || dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf());
            default:
                // newest
                return arr.sort((a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf());
        }
    }, [reviews, sortBy]);

    // --- Pagination ---
    const [currentPage, setCurrentPage] = useState<number>(1);
    const pageSize = 5;
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedReviews = sortedReviews.slice(startIndex, endIndex);
    const listTopRef = useRef<HTMLDivElement>(null);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        listTopRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    };

    // --- Rating summary ---
    const total = reviews.length;
    const avg =
        total === 0 ? 0 : Math.round((reviews.reduce((s, r) => s + r.rating, 0) / total) * 10) / 10;

    const dist = useMemo(() => {
        const map: Record<number, number> = {5: 0, 4: 0, 3: 0, 2: 0, 1: 0};
        for (const r of reviews) map[r.rating] = (map[r.rating] || 0) + 1;
        return map;
    }, [reviews]);

    // --- Submit ---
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

    return (
        <div className="mt-16 border-t pt-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
                <h2 className="text-2xl font-semibold">
                    Đánh giá sản phẩm {total > 0 && <span className="text-gray-500">({total})</span>}
                </h2>
                {total > 0 && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Sắp xếp:</span>
                        <Select
                            size="middle"
                            value={sortBy}
                            onChange={(v) => {
                                setSortBy(v as any);
                                setCurrentPage(1);
                            }}
                            style={{width: 180}}
                        >
                            <Option value="newest">Mới nhất</Option>
                            <Option value="highest">Sao cao → thấp</Option>
                            <Option value="lowest">Sao thấp → cao</Option>
                        </Select>
                    </div>
                )}
            </div>

            {/* Rating summary */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 mb-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="flex flex-col items-center justify-center">
                        <Title level={2} style={{margin: 0}}>
                            {avg.toFixed(1)}
                        </Title>
                        <Rate disabled allowHalf value={avg} className="!text-base"/>
                        <Text type="secondary" className="mt-1 text-sm">
                            {total} đánh giá
                        </Text>
                    </div>

                    <div className="sm:col-span-2 grid grid-cols-1 gap-2">
                        {[5, 4, 3, 2, 1].map((star) => {
                            const count = dist[star] || 0;
                            const percent = total ? Math.round((count / total) * 100) : 0;
                            return (
                                <div key={star} className="flex items-center gap-3">
                                    <span className="w-10 text-sm">{star}★</span>
                                    <div className="flex-1">
                                        <Progress
                                            percent={percent}
                                            showInfo={false}
                                            strokeColor={{from: '#fdc700', to: '#fdc700'}}
                                        />
                                    </div>
                                    <span className="w-14 text-right text-xs text-gray-600">{count}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* List */}
            <div ref={listTopRef}/>
            {total === 0 && !isLoading ? (
                <div className="py-10">
                    <Empty description="Chưa có đánh giá nào. Hãy là người đầu tiên!"/>
                </div>
            ) : (
                <List
                    className="review-list rounded-xl border border-gray-200 bg-white"
                    itemLayout="horizontal"
                    dataSource={paginatedReviews}
                    loading={isLoading}
                    locale={{emptyText: <div className="py-10"><Empty description="Không có đánh giá"/></div>}}
                    renderItem={(item) => {
                        const isMe = currentUserId && item.userId === currentUserId;
                        return (
                            <li
                                className={`flex gap-4 p-5 border-b border-gray-200 last:border-b-0 ${
                                    isMe ? 'bg-blue-50/50' : ''
                                }`}
                            >
                                <Avatar
                                    src={
                                        item.avatarUrl ||
                                        `https://api.dicebear.com/7.x/miniavs/svg?seed=${item.userId}`
                                    }
                                    alt={item.userName}
                                    size={44}
                                />
                                <div className="flex-1">
                                    <div className="flex items-start gap-3">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2">
                                                <Text strong className="text-sm">
                                                    {item.userName || `User ${item.userId?.substring(0, 8)}`}
                                                </Text>
                                                {isMe && (
                                                    <span
                                                        className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-600">
                            Bạn
                          </span>
                                                )}
                                            </div>
                                            <Rate disabled value={item.rating} className="!text-sm my-1"/>
                                        </div>

                                        <Tooltip title={dayjs(item.createdAt).format('DD/MM/YYYY HH:mm')}>
                                            <Text type="secondary" className="text-xs ml-auto self-start">
                                                {dayjs(item.createdAt).fromNow?.() || dayjs(item.createdAt).format('DD/MM/YYYY')}
                                            </Text>
                                        </Tooltip>
                                    </div>

                                    <Paragraph
                                        className="!mb-0 mt-1"
                                        ellipsis={{rows: 3, expandable: true, symbol: 'Xem thêm'}}
                                    >
                                        {item.comment}
                                    </Paragraph>
                                </div>
                            </li>
                        );
                    }}
                />
            )}

            {total > pageSize && (
                <div className="mt-4 flex justify-center">
                    <Pagination
                        current={currentPage}
                        pageSize={pageSize}
                        total={sortedReviews.length}
                        onChange={handlePageChange}
                        showSizeChanger={false}
                    />
                </div>
            )}

            <Divider/>

            {/* Form gửi review */}
            <div className="mt-8 rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="text-xl font-medium mb-4">Gửi đánh giá của bạn</h3>
                {!isLoggedIn && (
                    <Text type="secondary" className="block mb-3">
                        Bạn cần đăng nhập để gửi đánh giá.
                    </Text>
                )}
                <Form
                    form={form}
                    onFinish={handleFinish}
                    layout="vertical"
                    disabled={!isLoggedIn}
                >
                    <Form.Item
                        name="rating"
                        label="Chất lượng sản phẩm"
                        rules={[{required: true, message: 'Vui lòng chọn số sao!'}]}
                    >
                        <Rate/>
                    </Form.Item>
                    <Form.Item
                        name="comment"
                        label="Nhận xét của bạn"
                        rules={[
                            {required: true, message: 'Vui lòng viết nhận xét!'},
                            {min: 10, message: 'Nhận xét tối thiểu 10 ký tự.'},
                        ]}
                    >
                        <Input.TextArea
                            rows={4}
                            placeholder="Sản phẩm rất tốt..."
                            showCount
                            maxLength={1000}
                        />
                    </Form.Item>
                    <Form.Item>
                        <Button htmlType="submit" type="primary">
                            Gửi đánh giá
                        </Button>
                    </Form.Item>
                </Form>
            </div>
        </div>
    );
};

export default ProductReviews;
