import React, {useState} from 'react';
import {Button, Card, Form, Input, notification, Result, Typography} from 'antd';
import {useSupportTicket} from "../../hooks/useSupportTicket.ts";
import {useNavigate} from "react-router-dom";

const {Title, Paragraph} = Typography;

const ContactPage: React.FC = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const {isCreating, createSupportTicket} = useSupportTicket();

    const handleFinish = async (values: { subject: string; description: string }) => {
        const success = await createSupportTicket(values);
        if (success) {
            setIsSubmitted(true);
            form.resetFields();
        } else {
            notification.error({message: 'Gửi yêu cầu thất bại, vui lòng thử lại.'});
        }
    };

    if (isSubmitted) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <Result
                    status="success"
                    title="Gửi Yêu Cầu Hỗ Trợ Thành Công!"
                    subTitle="Cảm ơn bạn đã liên hệ. Chúng tôi đã nhận được yêu cầu của bạn và sẽ phản hồi qua email trong thời gian sớm nhất."
                    extra={[
                        <Button type="primary" key="home" onClick={() => navigate("/")}>
                            Về Trang Chủ
                        </Button>,
                    ]}
                />
            </div>
        );
    }

    return (
        <main className="container mx-auto px-4 py-10 lg:px-20">
            <div className="max-w-2xl mx-auto">
                <Card>
                    <Title level={2} className="text-center">Liên Hệ Hỗ Trợ</Title>
                    <Paragraph type="secondary" className="text-center mb-8">
                        Có thắc mắc hoặc cần giúp đỡ? Vui lòng điền vào biểu mẫu bên dưới và chúng tôi sẽ liên hệ lại
                        với bạn.
                    </Paragraph>
                    <Form form={form} layout="vertical" onFinish={handleFinish}>
                        <Form.Item
                            name="subject"
                            label="Tiêu đề"
                            rules={[{required: true, message: 'Vui lòng nhập tiêu đề!'}]}
                        >
                            <Input placeholder="Vấn đề bạn đang gặp phải là gì?" size="large"/>
                        </Form.Item>
                        <Form.Item
                            name="description"
                            label="Nội dung chi tiết"
                            rules={[{required: true, message: 'Vui lòng mô tả vấn đề!'}]}
                        >
                            <Input.TextArea rows={6} placeholder="Mô tả chi tiết vấn đề của bạn ở đây..."/>
                        </Form.Item>
                        <Form.Item>
                            <Button type="primary" htmlType="submit" size="large" danger block loading={isCreating}>
                                Gửi Yêu Cầu
                            </Button>
                        </Form.Item>
                    </Form>
                </Card>
            </div>
        </main>
    );
};

export default ContactPage;