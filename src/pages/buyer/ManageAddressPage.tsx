import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {Button, Card, Empty, notification, Popconfirm, Skeleton, Tag, Typography,} from 'antd';
import {useAddress} from "../../hooks/useAddress.ts";
import type {IUserAddressResponse} from "../../types/address.type.ts";
import AddressModal from "../../components/buyer/address/AddressModal.tsx";
import {useSelector} from "react-redux";
import {getUserId} from "../../store/reducers/auth.ts";

const {Title, Text} = Typography;

const ManageAddressPage: React.FC = () => {
    const {userAddresses, getUserAddresses, deleteAddress, updateAddress} = useAddress();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState<IUserAddressResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const userId = useSelector(getUserId);

    // tải danh sách địa chỉ
    const fetchAddresses = useCallback(async () => {
        try {
            setLoading(true);
            await getUserAddresses();
        } finally {
            setLoading(false);
        }
    }, [getUserAddresses]);

    useEffect(() => {
        fetchAddresses();
    }, [fetchAddresses]);

    const handleMutateAddressDone = async () => {
        await fetchAddresses();
    };

    const handleOpenAddModal = () => {
        setEditingAddress(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (address: IUserAddressResponse) => {
        setEditingAddress(address);
        setIsModalOpen(true);
    };

    const handleDelete = async (addressId: number) => {
        await deleteAddress(addressId);
        notification.success({message: 'Xóa địa chỉ thành công!'});
        await fetchAddresses();
    };

    const handleSetDefault = async (address: IUserAddressResponse) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const {provinceName, districtName, wardName, ...rest} = address;
        await updateAddress({...rest, id: rest.addressId, isDefault: true, userId});
        notification.success({message: 'Đã đặt làm địa chỉ mặc định!'});
        await fetchAddresses();
    };

    const hasData = (userAddresses?.length || 0) > 0;

    // Sắp xếp: mặc định hiển thị địa chỉ mặc định lên đầu
    const data = useMemo(() => {
        const arr = [...(userAddresses || [])];
        return arr.sort((a, b) => Number(b.isDefault) - Number(a.isDefault));
    }, [userAddresses]);

    return (
        <div className="w-full max-w-5xl mx-auto bg-white">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <Title level={3} style={{margin: 0}} className="!text-[#4f3f8b]">Sổ Địa Chỉ</Title>
                <Button type="primary" onClick={handleOpenAddModal}>
                    Thêm Địa Chỉ Mới
                </Button>
            </div>

            {/* List */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Array.from({length: 4}).map((_, i) => (
                        <Card key={i} className="!my-2 rounded-xl">
                            <Skeleton active paragraph={{rows: 3}}/>
                        </Card>
                    ))}
                </div>
            ) : hasData ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-fr">
                    {data.map((address) => (
                        <Card key={address.addressId} className="h-full rounded-xl">
                            <div className="flex items-center justify-between">
                                <div className="font-semibold">{address.recipientName}</div>
                                {address.isDefault &&
                                    <Tag color="processing" className="!m-0 !rounded-full">Mặc định</Tag>}
                            </div>

                            <div className="flex flex-col h-full mt-3">
                                <div className="space-y-1 flex-1">
                                    <div className="text-gray-600">SĐT: {address.recipientPhoneNumber}</div>
                                    <div className="text-gray-700">
                                        {address.addressLine}, {address.wardName}, {address.districtName}, {address.provinceName}
                                    </div>
                                </div>

                                <div className="flex items-center justify-end gap-2 pt-3 mt-auto">
                                    <Button type="link" onClick={() => handleOpenEditModal(address)}>Sửa</Button>
                                    <Popconfirm
                                        title="Bạn có chắc muốn xóa địa chỉ này?"
                                        onConfirm={() => handleDelete(address.addressId)}
                                        okText="Xóa"
                                        cancelText="Hủy"
                                    >
                                        <Button type="link" danger>Xóa</Button>
                                    </Popconfirm>
                                    {!address.isDefault && (
                                        <Button onClick={() => handleSetDefault(address)} className="rounded-lg">
                                            Đặt làm mặc định
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

            ) : (
                <div className="py-10">
                    <Empty
                        description="Bạn chưa có địa chỉ nào."
                        imageStyle={{height: 80}}
                    />
                    <div className="text-center mt-4">
                        <Button type="primary" onClick={handleOpenAddModal}>
                            Thêm Địa Chỉ Mới
                        </Button>
                    </div>
                </div>
            )}

            {/* Modal */}
            <AddressModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                initialData={editingAddress}
                onMutateDone={handleMutateAddressDone}
            />
        </div>
    );
};

export default ManageAddressPage;
