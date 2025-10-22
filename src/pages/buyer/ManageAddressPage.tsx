import React, {useEffect, useState} from 'react';
import {Button, Card, Empty, notification, Popconfirm, Tag} from 'antd';
import {useAddress} from "../../hooks/useAddress.ts";
import type {IUserAddressResponse} from "../../types/address.type.ts";
import AddressModal from "../../components/buyer/address/AddressModal.tsx";
import {useSelector} from "react-redux";
import {getUserId} from "../../store/reducers/auth.ts";

const ManageAddressPage: React.FC = () => {
    const {userAddresses, getUserAddresses, deleteAddress, updateAddress} = useAddress();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState<IUserAddressResponse | null>(null);
    const userId = useSelector(getUserId)

    console.log(editingAddress);

    useEffect(() => {
        getUserAddresses().then();
    }, [getUserAddresses]);

    const handleMutateAddressDone = async () => {
        await getUserAddresses().then();
    }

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
        await getUserAddresses();
    };

    const handleSetDefault = async (address: IUserAddressResponse) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const {provinceName, districtName, wardName, ...rest} = address
        await updateAddress({...rest, id: rest.addressId, isDefault: true, userId: userId});
        notification.success({message: 'Đặt làm địa chỉ mặc định thành công!'});
        await getUserAddresses();
    };

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold text-red-500">Sổ Địa Chỉ</h1>
                <Button type="primary" danger onClick={handleOpenAddModal}>
                    Thêm Địa Chỉ Mới
                </Button>
            </div>

            <div className="space-y-4">
                {userAddresses && userAddresses.length > 0 ? (
                    userAddresses.map(address => (
                        <Card className={'!my-2'}>
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-4 mb-2">
                                        <p className="font-bold text-lg">{address.recipientName}</p>
                                        {address.isDefault && <Tag color="red">Mặc định</Tag>}
                                    </div>
                                    <p className="text-gray-600">SĐT: {address.recipientPhoneNumber}</p>
                                    <p className="text-gray-600">
                                        {`${address.addressLine}, ${address.wardName}, ${address.districtName}, ${address.provinceName}`}
                                    </p>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <div className="flex gap-2">
                                        <Button type="link" onClick={() => handleOpenEditModal(address)}>Sửa</Button>
                                        <Popconfirm
                                            title="Bạn có chắc muốn xóa địa chỉ này?"
                                            onConfirm={() => handleDelete(address?.addressId)}
                                            okText="Xóa"
                                            cancelText="Hủy"
                                        >
                                            <Button type="link" danger>Xóa</Button>
                                        </Popconfirm>
                                    </div>
                                    {!address.isDefault && (
                                        <Button onClick={() => handleSetDefault(address)}>
                                            Đặt làm mặc định
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))
                ) : (
                    <Empty description="Bạn chưa có địa chỉ nào. Hãy thêm một địa chỉ mới!"/>
                )}
            </div>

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