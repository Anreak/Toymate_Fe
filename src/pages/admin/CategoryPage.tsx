import React, {useEffect, useState} from "react";
import {Form, Input, message, Modal, Space, Table, Typography} from "antd";
import type {ColumnsType} from "antd/es/table";
import {useCategory} from "../../hooks/useCategory.ts";
import type {ICategoryResponse, ICreateCategoryRequest} from "../../types/category.type.ts";
import Button from "../../components/common/Button.tsx";

const {Title} = Typography;

const CategoryPage: React.FC = () => {
    const {listCategories, getListCategories, createCategory} = useCategory();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();

    useEffect(() => {
        getListCategories().then();
    }, [getListCategories]);

    const handleCreate = async (values: ICreateCategoryRequest) => {

        await createCategory(values);
        message.success("Tạo danh mục thành công!");
        setIsModalOpen(false);
        form.resetFields();
        await getListCategories();
    };

    const columns: ColumnsType<ICategoryResponse> = [
        {title: "ID", dataIndex: "id", key: "id", width: 80},
        {title: "Tên danh mục", dataIndex: "name", key: "name"},
        {title: "Mô tả", dataIndex: "description", key: "description"},
    ];

    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <Space className="flex justify-between mb-4">
                <Title level={3} className="text-primary">Category Management</Title>
                <Button customVariant={'white'} type="primary" onClick={() => setIsModalOpen(true)}>
                    + Thêm danh mục
                </Button>
            </Space>

            <Table
                bordered
                rowKey="id"
                columns={columns}
                dataSource={listCategories}
                pagination={{pageSize: 5}}
            />

            <Modal
                title="Thêm danh mục mới"
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                okText="Tạo"
                cancelText="Hủy"
                onOk={() => form.submit()}
            >
                <Form form={form} layout="vertical" onFinish={handleCreate}>
                    <Form.Item
                        label="Tên danh mục"
                        name="name"
                        rules={[{required: true, message: "Vui lòng nhập tên danh mục!"}]}
                    >
                        <Input placeholder="Ví dụ: Công nghệ, Kinh tế..."/>
                    </Form.Item>

                    <Form.Item label="Mô tả" name="description">
                        <Input.TextArea placeholder="Mô tả ngắn gọn về danh mục" rows={3}/>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default CategoryPage;
