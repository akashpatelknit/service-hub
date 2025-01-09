import dayjs from 'dayjs'
import StatusTag from '../StatusTag'

const DateColumn = () => ({
    title: 'Date & Time',
    dataIndex: 'createdAt',
    render: (createdAt) => (
        <>
            <div>{dayjs(createdAt).format('DD-MM-YYYY')}</div>
            <div>{dayjs(createdAt).format('hh:mm A')}</div>
        </>
    )
})

const OrderNumberColumn = () => ({
    title: 'Order Number',
    dataIndex: 'orderNumber'
})

const ProductColumn = () => ({
    title: 'Product',
    dataIndex: 'product'
})

const AmountColumn = () => ({
    title: 'Amount',
    dataIndex: 'amount'
})

const StatusColumn = () => ({
    title: 'Status',
    dataIndex: 'status',
    render: (value) => <StatusTag status={value} />
})

const LocationColumn = () => ({
    title: 'Location',
    dataIndex: 'location'
})

const ProfileImageColumn = () => ({
    title: 'Profile',
    width: '5%',
    dataIndex: 'selfieImage',
    render: (value) => (
        <img
            src={value}
            style={{
                width: 40,
                height: 40,
                borderRadius: '50%'
            }}
        />
    )
})

const PhoneNoColumn = () => ({
    title: 'Phone Number',
    dataIndex: 'phoneNumber'
})

const VendorNameColumn = () => ({
    title: 'Vendor Name',
    dataIndex: 'vendorName',
    render: (_, record) => (
        <>
            {record?.firstName && <span>{record?.firstName} </span>}
            {record?.middleName && <span>{record?.middleName} </span>}
            {record?.lastName && <span>{record?.lastName}</span>}
        </>
    )
})

const UserNameColumn = () => ({
    title: 'User Name',
    dataIndex: 'userName'
})

const AddressColumn = () => ({
    title: 'Address',
    dataIndex: 'address',
    width: '20%',
    render: (_, record) => (
        <>
            {record?.addressLine1 && <span>{record?.addressLine1} </span>}
            {record?.addressLine2 && <span>{record?.addressLine2} </span>}
            {record?.city && <span>{record?.city}, </span>}
            {record?.state && <span>{record?.state}, </span>}
            {record?.country && <span>{record?.country}, </span>}
            {record?.zipCode && <span>{record?.zipCode} </span>}
        </>
    )
})

export {
    AddressColumn,
    UserNameColumn,
    DateColumn,
    OrderNumberColumn,
    ProductColumn,
    AmountColumn,
    StatusColumn,
    LocationColumn,
    ProfileImageColumn,
    PhoneNoColumn,
    VendorNameColumn
}
