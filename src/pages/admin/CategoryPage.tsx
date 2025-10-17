import React, {useEffect, useState} from "react";
import {Form, Input, message, Modal, Space, Table, Typography} from "antd";
import type {ColumnsType} from "antd/es/table";
import {useCategory} from "../../hooks/useCategory.ts";
import type {ICategoryResponse, ICreateCategoryRequest, IUpdateCategoryRequest} from "../../types/category.type.ts";
import Button from "../../components/common/Button.tsx";

const {Title} = Typography;

const CategoryPage: React.FC = () => {
    const {listCategories, getListCategories, createCategory, updateCategory, deleteCategory} = useCategory();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [form] = Form.useForm();
    const [updateForm] = Form.useForm();
    const [selectedCategory, setSelectedCategory] = useState<ICategoryResponse | null>(null);

    useEffect(() => {
        getListCategories().then();
    }, [getListCategories]);

    const handleCreate = async (values: ICreateCategoryRequest) => {
        await createCategory(values);
        message.success("Tạo danh mục thành công!");
        setIsCreateModalOpen(false);
        form.resetFields();
        await getListCategories();
    };

    const handleUpdate = async (values: IUpdateCategoryRequest) => {
        if (selectedCategory) {
            await updateCategory({...values, id: selectedCategory.id});
            message.success("Cập nhật danh mục thành công!");
            setIsUpdateModalOpen(false);
            updateForm.resetFields();
            setSelectedCategory(null);
            await getListCategories();
        }
    };

    const handleDelete = async (id: number) => {
        await deleteCategory(id);
        message.success("Xóa danh mục thành công!");
        await getListCategories();
    };

    const columns: ColumnsType<ICategoryResponse> = [
        {title: "ID", dataIndex: "id", key: "id", width: 80},
        {title: "Tên danh mục", dataIndex: "name", key: "name"},
        {title: "Mô tả", dataIndex: "description", key: "description"},
        {
            title: "Hành động",
            key: "action",
            width: 200,
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        customVariant="white"
                        type="primary"
                        onClick={() => {
                            setSelectedCategory(record);
                            updateForm.setFieldsValue(record);
                            setIsUpdateModalOpen(true);
                        }}
                    >
                        Sửa
                    </Button>
                    <Button
                        customVariant="white"
                        type="primary"
                        danger
                        onClick={() => handleDelete(record.id)}
                    >
                        Xóa
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <Space className="flex justify-between mb-4">
                <Title level={3} className="text-primary">Category Management</Title>
                <Button customVariant={'white'} type="primary" onClick={() => setIsCreateModalOpen(true)}>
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
                open={isCreateModalOpen}
                onCancel={() => setIsCreateModalOpen(false)}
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

            <Modal
                title="Cập nhật danh mục"
                open={isUpdateModalOpen}
                onCancel={() => {
                    setIsUpdateModalOpen(false);
                    setSelectedCategory(null);
                    updateForm.resetFields();
                }}
                okText="Cập nhật"
                cancelText="Hủy"
                onOk={() => updateForm.submit()}
            >
                <Form form={updateForm} layout="vertical" onFinish={handleUpdate}>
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